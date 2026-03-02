import StatsCard from '../components/StatsCard'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-slate-400">Overview of platform activity and metrics</p>
      </div>

      <div key="0" className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Samba Brasil</h1>
          <p className="text-slate-400">Discover Brazil, Learn Samba, Taste Culture</p>
        </div>
        
      </div>

      <StatsCard key="1" data={[{"id":"total_bookings","label":"Total Bookings","value":"127","icon":"calendar-check","color":"blue"},{"id":"monthly_revenue","label":"Monthly Revenue","value":"$2,450","icon":"dollar-sign","color":"green"},{"id":"upcoming_lessons","label":"Upcoming Lessons","value":"15","icon":"clock","color":"orange"},{"id":"popular_recipes","label":"Recipe Collection","value":"89","icon":"heart","color":"red"},{"id":"cultural_articles","label":"Cultural Content","value":"156","icon":"book-open","color":"purple"},{"id":"lesson_completion_rate","label":"Lesson Completion Rate","value":"92%","icon":"check-circle","color":"green"}]} />

      <div key="2" className="card">
        <p className="text-slate-400">Component: card</p>
      </div>
    </div>
  )
}
