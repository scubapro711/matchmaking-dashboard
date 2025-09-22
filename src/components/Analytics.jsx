import React, { useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  Heart, 
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Award,
  Clock
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart as RechartsPieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line,
  AreaChart,
  Area
} from 'recharts';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30d');

  // נתוני דוגמה לאנליטיקה
  const successRateData = [
    { month: 'ינואר', matches: 45, meetings: 32, relationships: 12 },
    { month: 'פברואר', matches: 52, meetings: 38, relationships: 15 },
    { month: 'מרץ', matches: 48, meetings: 35, relationships: 14 },
    { month: 'אפריל', matches: 61, meetings: 44, relationships: 18 },
    { month: 'מאי', matches: 58, meetings: 42, relationships: 16 },
    { month: 'יוני', matches: 67, meetings: 49, relationships: 21 }
  ];

  const ageDistribution = [
    { range: '18-22', male: 45, female: 52 },
    { range: '23-27', male: 128, female: 134 },
    { range: '28-32', male: 156, female: 142 },
    { range: '33-37', male: 89, female: 76 },
    { range: '38-42', male: 34, female: 28 },
    { range: '43+', male: 22, female: 18 }
  ];

  const cityDistribution = [
    { name: 'ירושלים', value: 278, color: '#8B5CF6' },
    { name: 'בני ברק', value: 267, color: '#EC4899' },
    { name: 'אשדוד', value: 158, color: '#10B981' },
    { name: 'פתח תקווה', value: 134, color: '#F59E0B' },
    { name: 'חיפה', value: 98, color: '#EF4444' },
    { name: 'אחר', value: 190, color: '#6B7280' }
  ];

  const weeklyActivity = [
    { day: 'א', logins: 45, searches: 23, matches: 12 },
    { day: 'ב', logins: 67, searches: 34, matches: 19 },
    { day: 'ג', logins: 52, searches: 28, matches: 15 },
    { day: 'ד', logins: 78, searches: 41, matches: 23 },
    { day: 'ה', logins: 89, searches: 47, matches: 28 },
    { day: 'ו', logins: 34, searches: 18, matches: 9 },
    { day: 'ש', logins: 12, searches: 6, matches: 3 }
  ];

  const matchQualityData = [
    { score: '90-100', count: 45, percentage: 15 },
    { score: '80-89', count: 89, percentage: 30 },
    { score: '70-79', count: 134, percentage: 45 },
    { score: '60-69', count: 30, percentage: 10 }
  ];

  const StatCard = ({ title, value, change, icon: Icon, color, subtitle }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          {change && (
            <p className={`text-sm mt-1 flex items-center ${
              change > 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              <TrendingUp className={`h-3 w-3 ml-1 ${change < 0 ? 'rotate-180' : ''}`} />
              {change > 0 ? '+' : ''}{change}% מהחודש שעבר
            </p>
          )}
          {subtitle && (
            <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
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
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">אנליטיקה ודוחות</h1>
          <p className="text-gray-600">ניתוח מעמיק של ביצועי המערכת ושיעורי ההצלחה</p>
        </div>
        
        <div className="flex space-x-3 space-x-reverse">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="7d">7 ימים אחרונים</option>
            <option value="30d">30 ימים אחרונים</option>
            <option value="90d">3 חודשים אחרונים</option>
            <option value="1y">שנה אחרונה</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="שיעור הצלחה כללי"
          value="73.2%"
          change={5.4}
          icon={Target}
          color="bg-green-500"
          subtitle="מהתאמות הובילו לפגישה"
        />
        <StatCard
          title="התאמות החודש"
          value="342"
          change={12.3}
          icon={Heart}
          color="bg-pink-500"
          subtitle="גידול משמעותי"
        />
        <StatCard
          title="מועמדים פעילים"
          value="892"
          change={-2.1}
          icon={Users}
          color="bg-blue-500"
          subtitle="מתוך 1,125 סה״כ"
        />
        <StatCard
          title="ציון איכות ממוצע"
          value="84.7"
          change={3.2}
          icon={Award}
          color="bg-purple-500"
          subtitle="שיפור באלגוריתם"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Success Rate Trend */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">מגמת שיעורי הצלחה</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={successRateData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area 
                type="monotone" 
                dataKey="matches" 
                stackId="1" 
                stroke="#8B5CF6" 
                fill="#8B5CF6" 
                fillOpacity={0.6}
                name="התאמות"
              />
              <Area 
                type="monotone" 
                dataKey="meetings" 
                stackId="1" 
                stroke="#EC4899" 
                fill="#EC4899" 
                fillOpacity={0.6}
                name="פגישות"
              />
              <Area 
                type="monotone" 
                dataKey="relationships" 
                stackId="1" 
                stroke="#10B981" 
                fill="#10B981" 
                fillOpacity={0.6}
                name="קשרים"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* City Distribution */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">התפלגות גיאוגרפית</h3>
            <PieChart className="h-5 w-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RechartsPieChart>
              <Pie
                data={cityDistribution}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {cityDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </RechartsPieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Age Distribution */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">התפלגות גילאים</h3>
            <Users className="h-5 w-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ageDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="male" fill="#8B5CF6" name="גברים" />
              <Bar dataKey="female" fill="#EC4899" name="נשים" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Activity */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">פעילות שבועית</h3>
            <Activity className="h-5 w-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="logins" 
                stroke="#8B5CF6" 
                strokeWidth={2}
                name="כניסות"
              />
              <Line 
                type="monotone" 
                dataKey="searches" 
                stroke="#EC4899" 
                strokeWidth={2}
                name="חיפושים"
              />
              <Line 
                type="monotone" 
                dataKey="matches" 
                stroke="#10B981" 
                strokeWidth={2}
                name="התאמות"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Match Quality Distribution */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">איכות התאמות</h3>
          <div className="space-y-4">
            {matchQualityData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className={`w-3 h-3 rounded-full ${
                    index === 0 ? 'bg-green-500' :
                    index === 1 ? 'bg-blue-500' :
                    index === 2 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}></div>
                  <span className="text-sm text-gray-700">{item.score}%</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <span className="text-sm font-medium text-gray-900">{item.count}</span>
                  <span className="text-xs text-gray-500">({item.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">פילטרים מובילים</h3>
          <div className="space-y-3">
            {[
              { filter: 'גיל 25-30', success: '89%', color: 'bg-green-100 text-green-800' },
              { filter: 'אותה עדה', success: '84%', color: 'bg-blue-100 text-blue-800' },
              { filter: 'אותה עיר', success: '76%', color: 'bg-purple-100 text-purple-800' },
              { filter: 'השכלה דומה', success: '71%', color: 'bg-yellow-100 text-yellow-800' }
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-900">{item.filter}</span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${item.color}`}>
                  {item.success}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Insights */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">תובנות אחרונות</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 space-x-reverse">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">שיפור באלגוריתם</p>
                <p className="text-xs text-gray-600">ציון ההתאמה הממוצע עלה ב-3.2%</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 space-x-reverse">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">עלייה בפעילות</p>
                <p className="text-xs text-gray-600">12% יותר חיפושים השבוע</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 space-x-reverse">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">מגמה חיובית</p>
                <p className="text-xs text-gray-600">יותר התאמות איכותיות (90%+)</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 space-x-reverse">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">שיפור גיאוגרפי</p>
                <p className="text-xs text-gray-600">פחות חשיבות למרחק בהתאמות</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
