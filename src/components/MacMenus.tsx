import * as Dropdown from "@radix-ui/react-dropdown-menu";
import { useLayoutEffect, useRef, useState } from "react";
import { Check, ChevronRight } from "lucide-react";
import { FaApple } from "react-icons/fa";

export interface DesktopCommand {
  label: string;
  shortcut?: string;
  run?: () => void;
  children?: DesktopCommand[];
  checked?: boolean;
  disabled?: boolean;
}

function CommandItem({ command, dismiss }: { command: DesktopCommand; dismiss: () => void }) {
  if (command.children) {
    return (
      <Dropdown.Sub>
        <Dropdown.SubTrigger disabled={command.disabled} className="mac-command-item mac-sub-trigger">
          {command.label}<span aria-hidden="true"><ChevronRight size={13} /></span>
        </Dropdown.SubTrigger>
        <Dropdown.Portal>
          <Dropdown.SubContent data-menu-surface className="mac-command-menu" sideOffset={2} alignOffset={-4}>
            <Dropdown.RadioGroup value={command.children.find(child => child.checked)?.label}>
              {command.children.map(child => <CommandItem key={child.label} command={child} dismiss={dismiss} />)}
            </Dropdown.RadioGroup>
          </Dropdown.SubContent>
        </Dropdown.Portal>
      </Dropdown.Sub>
    );
  }
  const select = () => { dismiss(); command.run?.(); };
  return command.checked === undefined ? (
    <Dropdown.Item disabled={command.disabled} className="mac-command-item" onSelect={select}>{command.label}{command.shortcut && <kbd>{command.shortcut}</kbd>}</Dropdown.Item>
  ) : (
    <Dropdown.RadioItem value={command.label} className="mac-command-item" onSelect={select}>
        <Dropdown.ItemIndicator className="mac-menu-check"><Check size={12} /></Dropdown.ItemIndicator>{command.label}
    </Dropdown.RadioItem>
  );
}

interface Props {
  menus: { name: string; groups: DesktopCommand[][] }[];
  panel: string | null;
  setPanel: React.Dispatch<React.SetStateAction<string | null>>;
}

export function MacMenus({ menus, panel, setPanel }: Props) {
  const bar = useRef<HTMLElement>(null);
  const [tabStop, setTabStop] = useState("Apple");
  const focusableMenu = menus.some(menu => menu.name === tabStop) ? tabStop : menus[0].name;
  const menuOpen = menus.some(menu => menu.name === panel);

  const keyboardDestination = useRef<string | null>(null);
  useLayoutEffect(() => {
    if (!panel || keyboardDestination.current !== panel) return;
    keyboardDestination.current = null;
    const trigger = bar.current?.querySelector<HTMLButtonElement>(`[data-menu="${panel}"]`);
    const popup = document.getElementById(trigger?.getAttribute("aria-controls") ?? "");
    popup?.querySelector<HTMLElement>('[role="menuitem"]:not([data-disabled])')?.focus();
  }, [panel]);

  function move(name: string, key: string) {
    const index = menus.findIndex(menu => menu.name === name);
    const next = menus[(index + (key === "ArrowRight" ? 1 : -1) + menus.length) % menus.length].name;
    setTabStop(next);
    if (menuOpen) {
      keyboardDestination.current = next;
      setPanel(next);
    } else {
      bar.current?.querySelector<HTMLButtonElement>(`[data-menu="${next}"]`)?.focus();
    }
  }

  return (
    <nav ref={bar} role="menubar" aria-label="Desktop menu bar" className="flex h-full items-center">
      {menus.map(({ name, groups }, index) => (
        <Dropdown.Root key={name} modal={false} open={panel === name}
          onOpenChange={open => setPanel(current => open ? name : current === name ? null : current)}>
          <Dropdown.Trigger role="menuitem" data-menu={name} tabIndex={focusableMenu === name ? 0 : -1}
            aria-label={name === "Apple" ? "Apple Menu" : name} title={name === "Apple" ? "Apple Menu" : undefined}
            onFocus={() => setTabStop(name)}
            onPointerEnter={event => {
              if (event.pointerType === "mouse" && menuOpen && panel !== name) setPanel(name);
            }}
            onKeyDown={event => {
              if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault();
                move(name, event.key);
              }
            }}
            className={`mac-menu-trigger ${index === 1 ? "font-bold" : ""}`}>
            {name === "Apple" ? <FaApple size={14} /> : name}
          </Dropdown.Trigger>
          <Dropdown.Portal>
            <Dropdown.Content data-menu-surface align="start" sideOffset={3} aria-label={name}
              className="mac-command-menu"
              onInteractOutside={event => {
                if ((event.target as Element).closest("[data-menu-surface]")) event.preventDefault();
              }}
              onCloseAutoFocus={event => event.preventDefault()}
              onEscapeKeyDown={() => bar.current?.querySelector<HTMLButtonElement>(`[data-menu="${name}"]`)?.focus()}
              onKeyDown={event => {
                const target = event.target as HTMLElement;
                if (target.closest('[role="menu"]') !== event.currentTarget ||
                    (event.key === "ArrowRight" && target.closest('[aria-haspopup="menu"]'))) return;
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  move(name, event.key);
                }
              }}>
              {groups.map((commands, index) => (
                <Dropdown.Group key={index}>
                  {index > 0 && <Dropdown.Separator className="my-1 border-t border-black/10" />}
                  {commands.map(command => (
                    <CommandItem key={command.label} command={command} dismiss={() => setPanel(null)} />
                  ))}
                </Dropdown.Group>
              ))}
            </Dropdown.Content>
          </Dropdown.Portal>
        </Dropdown.Root>
      ))}
    </nav>
  );
}
