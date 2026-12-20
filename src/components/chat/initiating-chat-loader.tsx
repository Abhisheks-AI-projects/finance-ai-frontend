import AiIcon from "@/components/chat/animated-ai-icon";

export default function InitiatingChatLoader() {
  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center">
          <AiIcon size={28} animated />
        </div>
        <p className="text-sm font-medium text-foreground">Initiating new chat</p>
      </div>
    </div>
  );
}
