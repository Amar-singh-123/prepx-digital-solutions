import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="dark"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-[#111318] group-[.toaster]:text-[#F2F2F2] group-[.toaster]:border-white/[0.12] group-[.toaster]:shadow-soft-xl group-[.toaster]:rounded-lg",
          description: "group-[.toast]:text-[#9296A3]",
          actionButton: "group-[.toast]:bg-[#F2F2F2] group-[.toast]:text-[#08090D]",
          cancelButton: "group-[.toast]:bg-white/[0.08] group-[.toast]:text-[#C7CAD3]",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };
