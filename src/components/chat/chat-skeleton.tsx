export default function ChatSkeleton() {
  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Header skeleton */}
      <header
        className="h-14 bg-[#fdfbf8] flex items-center px-4 md:px-5 shrink-0"
        style={{ boxShadow: "0px 1px 4px rgba(0,0,0,0.03)" }}
      >
        <div className="flex items-center gap-2 animate-pulse">
          <div className="w-4 h-4 bg-black/5 rounded hidden md:block" />
          <div className="h-4 w-32 bg-black/5 rounded" />
        </div>
      </header>

      {/* Messages skeleton */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <div className="max-w-3xl mx-auto py-4 space-y-5 animate-pulse">
          {/* User message skeleton */}
          <div className="flex justify-end px-4">
            <div className="bg-black/3 rounded-2xl px-4 py-3 max-w-[70%] space-y-2">
              <div className="h-3.5 w-48 bg-black/5 rounded" />
            </div>
          </div>
          {/* AI message skeleton */}
          <div className="flex items-start gap-3 px-4">
            <div className="w-8 h-8 rounded-full bg-black/5 shrink-0" />
            <div className="flex-1 space-y-2 py-1">
              <div className="h-3.5 w-full bg-black/5 rounded" />
              <div className="h-3.5 w-4/5 bg-black/5 rounded" />
              <div className="h-3.5 w-3/5 bg-black/5 rounded" />
            </div>
          </div>
          {/* User message skeleton */}
          <div className="flex justify-end px-4">
            <div className="bg-black/3 rounded-2xl px-4 py-3 max-w-[70%] space-y-2">
              <div className="h-3.5 w-36 bg-black/5 rounded" />
            </div>
          </div>
          {/* AI message skeleton */}
          <div className="flex items-start gap-3 px-4">
            <div className="w-8 h-8 rounded-full bg-black/5 shrink-0" />
            <div className="flex-1 space-y-2 py-1">
              <div className="h-3.5 w-full bg-black/5 rounded" />
              <div className="h-3.5 w-2/3 bg-black/5 rounded" />
            </div>
          </div>
        </div>
      </div>

      {/* Input skeleton */}
      <div className="px-4 py-3 animate-pulse">
        <div className="max-w-3xl mx-auto h-11 bg-black/3 rounded-full" />
      </div>
    </div>
  );
}
