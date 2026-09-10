'use client';

import { 
  cloneElement, 
  isValidElement, 
  ReactElement, 
  ComponentPropsWithoutRef, 
  createContext, 
  useContext, 
  useState, 
  useCallback 
} from "react";

import { Toast as RadixToast } from "radix-ui";
import { Cross2Icon } from "@radix-ui/react-icons";

import style from './toast.module.scss';
interface ToastAction {
  altText: string,
  component: React.ReactNode
}

export type ToastData = {
  title: React.ReactNode,
  action?: ToastAction,
}

type ToastEntry = {
  id: string;
  data: ToastData;
  content: React.ReactNode;
}

type ToastContextValue = {
  toasts: ToastEntry[];
  addToast: (entry: Omit<ToastEntry, 'id'>) => void;
  removeToast: (id: string) => void;
}

type ToastProps = ComponentPropsWithoutRef<typeof RadixToast.Root> & {
  entry: ToastEntry,
}

type TriggerProps = {
  data: ToastData,
  content?: React.ReactNode,
  children: React.ReactNode
}

const ToastContext = createContext<ToastContextValue | null>(null);

function useToastContext() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('Toast components must be used inside of <Toast>')
  }

  return ctx;
}

function ToastComponent({
  entry,
  ...props
}: ToastProps) {
  const { data, content } = entry;

  return (
    <>
      <RadixToast.Root className={style['toast-root']} {...props}>
        <RadixToast.Title 
          asChild 
          className={style['toast-root__title']}
        >
          <div>
            { data.title }
          </div>
        </RadixToast.Title>
        <RadixToast.Description 
          asChild 
          className={style['toast-root__description']}
        >
          <div>
            { content }
          </div>
        </RadixToast.Description>
        {data.action && (
          <RadixToast.Action 
            altText={data.action.altText}
            className={style['toast-root__action']}
            asChild
          >
            { data.action.component }
          </RadixToast.Action>
        )}
        {!data.action && (
          <RadixToast.Close className={style['toast-root__close']} asChild>
            <Cross2Icon />
          </RadixToast.Close>
        )}
      </RadixToast.Root>
    </>
  )
}

function Trigger({
  data,
  content,
  children
}: TriggerProps) {
  const { addToast } = useToastContext();

  if (!isValidElement(children)) {
    return <>{ children }</>;
  }

  const child = children as ReactElement<{ onClick?: React.MouseEventHandler<HTMLElement> }>;

  return cloneElement(child, {
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      child.props.onClick?.(event);

      addToast({ data, content });
    },
  });
}

export default function Toast({
  children
}: {
  children: React.ReactNode
}) {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);

  const addToast = useCallback((entry: Omit<ToastEntry, 'id'>) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { ...entry, id }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      { children }

      {toasts.map((entry) => (
        <ToastComponent
          key={entry.id}
          entry={entry}
          onOpenChange={(open) => !open && removeToast(entry.id)}
        />
      ))}

      <RadixToast.Viewport className={style['toast-viewport']} />
    </ToastContext.Provider>
  );
}

Toast.Trigger = Trigger;