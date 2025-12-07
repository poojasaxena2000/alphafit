import Image from "next/image"

export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="container mx-auto p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/alpha.png" alt="ALPHA" height={40} width={30}/>
          <div>
            <div className="font-bold text-lg">
              {process.env.NEXT_PUBLIC_APP_NAME || "AlphaFit"}
            </div>
            <div className="text-sm text-slate-500 dark:text-slate-400">
              Personalized workout & diet plans
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
