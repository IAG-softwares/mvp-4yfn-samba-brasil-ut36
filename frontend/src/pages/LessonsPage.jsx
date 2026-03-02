import FormComponent from '../components/FormComponent'
import DataTable from '../components/DataTable'

export default function LessonsPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Samba Lessons</h1>
        <p className="text-slate-400">Book and manage samba lessons</p>
      </div>

      <div key="0" className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Samba Lessons</h1>
          <p className="text-slate-400">Book your dance journey with professional instruction</p>
        </div>
        
      </div>

      <FormComponent key="1" title="Book Your Samba Lesson" fields={[{"name":"studentName","label":"Student Name","type":"text","required":true},{"name":"email","label":"Email","type":"email","required":true},{"name":"phone","label":"Phone Number","type":"tel","required":true},{"name":"lessonDate","label":"Lesson Date","type":"date","required":true},{"name":"lessonTime","label":"Lesson Time","type":"time","required":true},{"name":"lessonType","label":"Lesson Type","type":"select","required":true,"options":["Beginner","Intermediate","Advanced","Private","Group"]},{"name":"duration","label":"Duration (minutes)","type":"select","required":true,"options":["60","90","120"]},{"name":"notes","label":"Special Requests","type":"textarea","required":false}]} />

      <DataTable key="2" columns={["Student Name","Date","Time","Type","Duration","Status","Actions"]} rows={[]} />
    </div>
  )
}
