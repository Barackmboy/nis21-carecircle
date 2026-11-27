// app/members/page.tsx
const executives = [
  { name: "Abdulrahman Abubakar", role: "Chairman" },
  { name: "Stephen Shehu", role: "Vice Chairman" },
  { name: "Mubarak Sadiq", role: "Secretary" },
  { name: "Usman Abubakar", role: "Vice Secretary" },
  { name: "Paul Wakawa", role: "Treasurer" },
  { name: "Usman Musa Zakariyya", role: "PRO" },
];

const members = [
  "Mubarak Sadiq", "Isah Paul Wakawa", "Ibrahim Lawan Muazu",
  "Abdulrahman Abubakar", "Umar Adamu", "Ali Yahaya El-Nafaty",
  "Usman Musa Zakariyya", "Lukuman Idris", "Mohammed Usaini",
  "Usman Musa Umar Kumo", "Yakubu Yusuf Nuhu", "Sani Garba Hamma",
  "Ibrahim Muhammad", "Abraham Moses", "Aliyu Abdullahi Bajoga",
  "Julius Jesse", "Yahaya Yakubu", "Muhammad Mudassir Abdurrahaman",
  "Yahya Aliyu", "Janeth Yakubu", "Usman Abubakar",
  "Isa Usman", "Stephen Shehu", "Musa Usman",
  "Muhammed Umar Garba", "Patience Paul", "Sadiqu Adamu",
  "Samaila Abubakar", "Abdulaziz Bello", "Abubakar Ismail Sadiq",
  "Idris Saidu", "Mabel Ismail Magaji", "Ibrahim Abubakar Abdullahi",
  "Abbakar Kumo", "Solomon Danladi", "Jordan Zubairu",
  "Sani Yusuf", "Dalhatu Amale Bello", "Uzairu Ibrahim Hassan",
  "Bashir Musa Auta", "Lukuman Isah Adamu", "Abdulbasid Danladi",
  "Faruk Jibril", "Mahiru Muhammed Bello", "Ahmad Abubakar Kumo",
  "Umar Yakubu Abdullahi", "Adamu Isa", "Ahmed Abubakar",
  "Bashir Abubakar", "Gabriel Kefas", "Najib Magaji",
  "Adiel Ewan", "Sani Alhassan", "Henry Kalayi Hassan",
  "Lukseni Shadrach Katai", "Abdullahi Saleh Dayar", "Mary Adams",
  "Mohammed Abdullahi", "Abubakar Abdullahi", "Adamu Lawan",
  "Musa Bappah", "Ahmad Babayo Muhammad",
];

function Initials({ name }: { name: string }) {
  const parts = name.split(" ");
  const initials = (parts[0]?.[0] || "") + (parts[1]?.[0] || "");
  return (
    <div className="w-20 h-20 rounded-full bg-emerald-700 flex items-center justify-center text-white text-2xl font-bold mx-auto">
      {initials.toUpperCase()}
    </div>
  );
}

export default function MembersPage() {
  return (
    <div className="min-h-screen bg-white p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-center">NIS-21 CARECIRCLE Members</h1>
      <p className="text-center text-gray-600 mt-2">62 Members - We Care For Each Other</p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Executives</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {executives.map((e) => (
          <div key={e.name} className="border rounded-xl p-4 text-center shadow">
            <Initials name={e.name} />
            <p className="font-bold mt-3">{e.name}</p>
            <p className="text-emerald-700 text-sm font-semibold">{e.role}</p>
            <p className="text-xs text-gray-400 mt-1">Photo coming soon</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">All Members (62)</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {members.map((name) => (
          <div key={name} className="border rounded-lg p-3 text-center">
            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold mx-auto">
              {name.split(" ")[0]?.[0]}{name.split(" ")[1]?.[0]}
            </div>
            <p className="text-sm font-medium mt-2">{name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
