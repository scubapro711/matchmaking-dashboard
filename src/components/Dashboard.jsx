import React from 'react';
import { 
  Users, 
  Heart, 
  TrendingUp, 
  Calendar,
  UserCheck,
  UserX,
  Clock,
  Star
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const Dashboard = () => {
  // נתוני דוגמה לגרפים
  const genderData = [
    { name: 'גברים', value: 624, color: '#8B5CF6' },
    { name: 'נשים', value: 500, color: '#EC4899' }
  ];

  const originData = [
    { name: 'אשכנזי', count: 232 },
    { name: 'מרוקו', count: 219 },
    { name: 'פרסי', count: 149 },
    { name: 'תימני', count: 94 },
    { name: 'עירקי', count: 74 },
    { name: 'אחר', count: 357 }
  ];

  const weeklyMatches = [
    { day: 'א', matches: 12 },
    { day: 'ב', matches: 19 },
    { day: 'ג', matches: 8 },
    { day: 'ד', matches: 15 },
    { day: 'ה', matches: 23 },
    { day: 'ו', matches: 7 },
    { day: 'ש', matches: 4 }
  ];

  const StatCard = ({ title, value, icon: Icon, color, change, description }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          {change && (
            <p className={`text-sm mt-1 ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? '+' : ''}{change}% מהשבוע שעבר
            </p>
          )}
          {description && (
            <p className="text-xs text-gray-500 mt-1">{description}</p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">דשבורד מערכת השידוכים</h1>
        <p className="text-gray-600">סקירה כללית של פעילות המערכת והתאמות</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="סה״כ מועמדים"
          value="1,125"
          icon={Users}
          color="bg-blue-500"
          change={8}
          description="מאגר מאוחד ומנוקה"
        />
        <StatCard
          title="התאמות השבוע"
          value="88"
          icon={Heart}
          color="bg-pink-500"
          change={15}
          description="התאמות איכותיות"
        />
        <StatCard
          title="שיעור הצלחה"
          value="73%"
          icon={TrendingUp}
          color="bg-green-500"
          change={5}
          description="מהתאמות הובילו לפגישה"
        />
        <StatCard
          title="מועמדים פעילים"
          value="892"
          icon={UserCheck}
          color="bg-purple-500"
          change={-2}
          description="זמינים להתאמות"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Gender Distribution */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">התפלגות מגדר</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={genderData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {genderData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [value, 'מועמדים']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center space-x-4 space-x-reverse mt-4">
            {genderData.map((item, index) => (
              <div key={index} className="flex items-center space-x-2 space-x-reverse">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-sm text-gray-600">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Matches Trend */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">התאמות השבוע</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weeklyMatches}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip formatter={(value) => [value, 'התאמות']} />
              <Line 
                type="monotone" 
                dataKey="matches" 
                stroke="#8B5CF6" 
                strokeWidth={3}
                dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Origins Distribution */}
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">התפלגות עדות</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={originData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => [value, 'מועמדים']} />
            <Bar dataKey="count" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Matches */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">התאמות אחרונות</h3>
          <div className="space-y-4">
            {[
              { id: 1, name1: 'דוד כהן', name2: 'שרה לוי', score: 92, time: '2 שעות' },
              { id: 2, name1: 'משה רוזן', name2: 'רחל גולד', score: 88, time: '4 שעות' },
              { id: 3, name1: 'יוסף מלר', name2: 'מרים כץ', score: 85, time: '6 שעות' },
              { id: 4, name1: 'אברהם שטרן', name2: 'אסתר ברק', score: 91, time: '8 שעות' }
            ].map((match) => (
              <div key={match.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <Heart className="h-4 w-4 text-pink-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {match.name1} ← → {match.name2}
                    </p>
                    <p className="text-xs text-gray-500">לפני {match.time}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm font-medium text-gray-900">{match.score}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">סטטוס המערכת</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-900">API Server</span>
              </div>
              <span className="text-sm text-green-600">פעיל</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-900">מנוע ההתאמות</span>
              </div>
              <span className="text-sm text-green-600">פעיל</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3 space-x-reverse">
                <Clock className="h-4 w-4 text-blue-500" />
                <span className="text-sm font-medium text-gray-900">עדכון אחרון</span>
              </div>
              <span className="text-sm text-blue-600">לפני 5 דקות</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-900">גיבוי נתונים</span>
              </div>
              <span className="text-sm text-yellow-600">מתוכנן לערב</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
