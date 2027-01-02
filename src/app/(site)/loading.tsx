export default function Loading() {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#FAFAFE]">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-2 border-[#E4DEF7]" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#7020D0] border-r-[#10C0FF] animate-spin" />
      </div>
      <span className="sr-only">Loading Mavix...</span>
    </div>
  );
}
