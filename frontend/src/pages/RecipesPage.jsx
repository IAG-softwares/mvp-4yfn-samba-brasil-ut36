

export default function RecipesPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Brazilian Recipes</h1>
        <p className="text-slate-400">Discover authentic Brazilian cuisine</p>
      </div>

      <div key="0" className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Brazilian Recipes</h1>
          <p className="text-slate-400">Taste the authentic flavors of Brazil</p>
        </div>
        
      </div>

      <div key="1" className="card">
        <p className="text-slate-400">Component: card</p>
      </div>

      <div key="2" className="card">
        <h3 className="text-lg font-semibold mb-4">Recipe Collection</h3>
        <div className="space-y-3">
          
          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <i className="fa-solid fa-circle text-blue-400"></i>
            <div>
              <p className="text-sm font-medium">undefined</p>
              <p className="text-xs text-slate-400">undefined</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <i className="fa-solid fa-circle text-blue-400"></i>
            <div>
              <p className="text-sm font-medium">undefined</p>
              <p className="text-xs text-slate-400">undefined</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <i className="fa-solid fa-circle text-blue-400"></i>
            <div>
              <p className="text-sm font-medium">undefined</p>
              <p className="text-xs text-slate-400">undefined</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
