// import react from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Dashboard from './features/task/component/Dashboard';
// import Calender from './features/task/component/Calender';
// import Profile from './features/task/component/Profile';
// import Setting from './features/task/component/Setting';

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Dashboard />} />
//         <Route path="/calender" element={<Calender />} />
//         <Route path="/profile" element={<Profile />} />
//         <Route path="/setting" element={<Setting />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
}
  from "recharts";

function App() {

  const data = [
    { Subject: 'Math', Score: 85 },
    { Subject: 'Science', Score: 90 },
    { Subject: 'History', Score: 78 },
    { Subject: 'English', Score: 92 },
    { Subject: 'Art', Score: 80 },
  ];

  return (
    <BarChart width={600} height={300} data={data}>
      <XAxis datakey="Subject" />
      <YAxis />
      <Tooltip />
      <Bar fill="#8884d8" dataKey="Score" />
    </BarChart>
  )
}
export default App;
