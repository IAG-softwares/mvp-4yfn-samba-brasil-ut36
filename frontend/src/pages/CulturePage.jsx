

export default function CulturePage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Cultural Content</h1>
        <p className="text-slate-400">Explore Brazilian culture, traditions, and history</p>
      </div>

      <div key="0" className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Brazilian Culture</h1>
          <p className="text-slate-400">Immerse yourself in the rich heritage of Brazil</p>
        </div>
        
      </div>

      <div key="1" className="card">
        <p className="text-slate-400">Component: card</p>
      </div>

      <div key="2" className="card">
        <h3 className="text-lg font-semibold mb-4">Featured Content</h3>
        <div className="space-y-3">
          
          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <i className="fa-solid fa-circle text-blue-400"></i>
            <div>
              <p className="text-sm font-medium">Carnival: Brazil's Greatest Celebration</p>
              <p className="text-xs text-slate-400">undefined</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <i className="fa-solid fa-circle text-blue-400"></i>
            <div>
              <p className="text-sm font-medium">The Origins of Samba Music</p>
              <p className="text-xs text-slate-400">undefined</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <i className="fa-solid fa-circle text-blue-400"></i>
            <div>
              <p className="text-sm font-medium">Capoeira: The Art of Brazilian Martial Arts</p>
              <p className="text-xs text-slate-400">undefined</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
