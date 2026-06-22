import type { Dictionary } from "@/i18n/dictionaries/pt";

interface SupportChatVisualProps {
  chat: Dictionary["supportChat"];
}

export const SupportChatVisual = ({ chat }: SupportChatVisualProps) => {
  return (
    <div className="mt-6 select-none overflow-hidden rounded-xl border border-border bg-background">
      <div className="flex items-center gap-2 border-b border-border bg-card px-4 py-2.5">
        <div className="size-2 rounded-full bg-green-500" />
        <span className="text-xs font-medium text-foreground">Hertwave</span>
        <span className="text-[10px] text-muted-foreground">{chat.status}</span>
      </div>

      <div className="space-y-3 px-4 py-3">
        <div className="flex justify-start">
          <div className="max-w-[75%] rounded-2xl rounded-bl-md bg-muted px-3 py-2">
            <p className="text-xs text-foreground">{chat.clientMsg1}</p>
          </div>
        </div>

        <div className="flex justify-end">
          <div className="max-w-[75%] rounded-2xl rounded-br-md bg-brand-primary px-3 py-2">
            <p className="text-xs text-white">{chat.agentMsg}</p>
          </div>
        </div>

        <div className="flex justify-start">
          <div className="max-w-[75%] rounded-2xl rounded-bl-md bg-muted px-3 py-2">
            <p className="text-xs text-foreground">{chat.clientMsg2}</p>
          </div>
        </div>

        <div className="flex justify-center">
          <span className="text-[10px] text-muted-foreground">
            {chat.repliedIn}
          </span>
        </div>
      </div>
    </div>
  );
};
