export default function RightRail(){
  return (
    <div className="bg-gray-100 p-4 rounded shadow-sm">
      <h4 className="text-blue-700 font-semibold">Announcements</h4>
      <p className="text-sm mt-2">New HR policies next week.<br/>Annual tech meetup: Dec 2025.</p>

      <h5 className="mt-4 font-semibold">Quick Links</h5>
      <ul className="list-disc list-inside text-sm text-sky-600">
        <li>Holiday Calendar</li>
        <li>Payroll</li>
        <li>IT Support</li>
        <li>Leave Request</li>
      </ul>
    </div>
  );
}
