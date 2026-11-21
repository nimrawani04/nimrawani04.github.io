import { useEffect, useState } from "react";

interface DeviceBattery extends EventTarget {
  level: number;
  charging: boolean;
}

const fallback = { batteryLevel: 100, isCharging: null as boolean | null };

export function useDeviceBattery() {
  const [status, setStatus] = useState(fallback);

  useEffect(() => {
    const device = navigator as Navigator & { getBattery?: () => Promise<DeviceBattery> };
    let active = true;
    let battery: DeviceBattery | undefined;
    const update = () => {
      if (!active || !battery) return;
      const { level, charging } = battery;
      setStatus(Number.isFinite(level) && level >= 0 && level <= 1
        ? { batteryLevel: Math.round(level * 100), isCharging: charging }
        : fallback);
    };

    async function subscribe() {
      try {
        battery = await device.getBattery?.();
        if (!active || !battery) return;
        update();
        battery.addEventListener("levelchange", update);
        battery.addEventListener("chargingchange", update);
      } catch {
        if (active) setStatus(fallback);
      }
    }
    void subscribe();
    return () => {
      active = false;
      battery?.removeEventListener("levelchange", update);
      battery?.removeEventListener("chargingchange", update);
    };
  }, []);

  return status;
}
