import React, { useState } from 'react';
import { 
  Search, 
  Heart, 
  Star, 
  Filter, 
  Sliders,
  User,
  MapPin,
  Calendar,
  Briefcase,
  Phone,
  Eye,
  MessageCircle,
  ThumbsUp,
  ThumbsDown,
  Zap
} from 'lucide-react';

const MatchFinder = () => {
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [ageRange, setAgeRange] = useState([25, 35]);
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedOrigin, setSelectedOrigin] = useState('all');
  const [minScore, setMinScore] = useState(70);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // נתוני דוגמה למועמדים
  const candidates = [
    { id: 1, name: 'דוד כהן', age: 28, city: 'ירושלים', origin: 'אשכנזי' },
    { id: 2, name: 'משה רוזן', age: 32, city: 'אשדוד', origin: 'מרוקו' },
    { id: 3, name: 'יוסף מלר', age: 26, city: 'חיפה', origin: 'תימני' },
    { id: 4, name: 'אברהם שטרן', age: 30, city: 'בני ברק', origin: 'אשכנזי' },
    { id: 5, name: 'שלמה כץ', age: 29, city: 'פתח תקווה', origin: 'עירקי' }
  ];

  // נתוני דוגמה להתאמות
  const matches = [
    {
      id: 1,
      name: 'שרה לוי',
      age: 25,
      city: 'בני ברק',
      origin: 'אשכנזי',
      occupation: 'מורה',
      score: 92,
      reasons: ['גיל מתאים', 'אותה עדה', 'קרבה גיאוגרפית', 'תחומי עניין דומים'],
      phone: '052-9876543',
      description: 'מורה במקצועה, אוהבת ספרות ומוזיקה קלאסית. מחפשת בן זוג רציני לבניית בית יהודי.'
    },
    {
      id: 2,
      name: 'רחל גולד',
      age: 29,
      city: 'פתח תקווה',
      origin: 'אשכנזי',
      occupation: 'עורכת דין',
      score: 88,
      reasons: ['השכלה גבוהה', 'אותה עדה', 'ערכים משותפים'],
      phone: '054-7777777',
      description: 'עורכת דין מצליחה, פעילה בקהילה. מעוניינת במשפחה גדולה ובחיים מלאי משמעות.'
    },
    {
      id: 3,
      name: 'מרים כץ',
      age: 27,
      city: 'ירושלים',
      origin: 'אשכנזי',
      occupation: 'אחות',
      score: 85,
      reasons: ['מקצוע מסור', 'גיל מתאים', 'אותה עדה'],
      phone: '053-1111111',
      description: 'אחות במחלקה פנימית, מתנדבת בארגוני חסד. אוהבת טבע וטיולים.'
    },
    {
      id: 4,
      name: 'אסתר ברק',
      age: 26,
      city: 'אשדוד',
      origin: 'אשכנזי',
      occupation: 'מעצבת גרפית',
      score: 91,
      reasons: ['יצירתיות', 'גיל מתאים', 'אישיות משלימה'],
      phone: '055-3333333',
      description: 'מעצבת גרפית עצמאית, אוהבת אמנות ותרבות. מחפשת שותף לחיים מלאי יופי ומשמעות.'
    },
    {
      id: 5,
      name: 'דבורה שמש',
      age: 24,
      city: 'חיפה',
      origin: 'אשכנזי',
      occupation: 'מתכנתת',
      score: 87,
      reasons: ['תחום טכנולוגי', 'גיל צעיר', 'השכלה גבוהה'],
      phone: '050-5555555',
      description: 'מתכנתת בחברת היי-טק, אוהבת חדשנות וטכנולוגיה. מעוניינת בשילוב בין קריירה למשפחה.'
    }
  ];

  const ScoreBar = ({ score }) => (
    <div className="flex items-center space-x-2 space-x-reverse">
      <div className="w-20 bg-gray-200 rounded-full h-2">
        <div 
          className={`h-2 rounded-full ${
            score >= 90 ? 'bg-green-500' : 
            score >= 80 ? 'bg-yellow-500' : 
            'bg-red-500'
          }`}
          style={{ width: `${score}%` }}
        ></div>
      </div>
      <span className="text-sm font-medium text-gray-700">{score}%</span>
    </div>
  );

  const MatchCard = ({ match }) => (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
            <User className="h-6 w-6 text-pink-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{match.name}</h3>
            <p className="text-sm text-gray-600">{match.occupation}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Star className="h-5 w-5 text-yellow-500" />
          <span className="text-lg font-bold text-gray-900">{match.score}%</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
        <div className="flex items-center space-x-2 space-x-reverse">
          <Calendar className="h-4 w-4" />
          <span>גיל {match.age}</span>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          <MapPin className="h-4 w-4" />
          <span>{match.city}</span>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          <User className="h-4 w-4" />
          <span>{match.origin}</span>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Phone className="h-4 w-4" />
          <span>{match.phone}</span>
        </div>
      </div>

      <div className="mb-4">
        <ScoreBar score={match.score} />
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">סיבות להתאמה:</h4>
        <div className="flex flex-wrap gap-2">
          {match.reasons.map((reason, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full"
            >
              {reason}
            </span>
          ))}
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {match.description}
      </p>

      <div className="flex space-x-2 space-x-reverse">
        <button className="flex-1 flex items-center justify-center space-x-2 space-x-reverse px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
          <ThumbsUp className="h-4 w-4" />
          <span>מעוניין</span>
        </button>
        <button className="flex-1 flex items-center justify-center space-x-2 space-x-reverse px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
          <Eye className="h-4 w-4" />
          <span>פרטים</span>
        </button>
        <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <ThumbsDown className="h-4 w-4 text-gray-600" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">חיפוש התאמות</h1>
        <p className="text-gray-600">מצא את ההתאמה המושלמת עם האלגוריתם החכם שלנו</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">בחר מועמד</h2>
            
            {/* Candidate Selection */}
            <div className="mb-6">
              <select
                value={selectedCandidate || ''}
                onChange={(e) => setSelectedCandidate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">בחר מועמד...</option>
                {candidates.map((candidate) => (
                  <option key={candidate.id} value={candidate.id}>
                    {candidate.name} - גיל {candidate.age}
                  </option>
                ))}
              </select>
            </div>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-md font-medium text-gray-900">פילטרים מתקדמים</h3>
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="text-purple-600 hover:text-purple-700"
                >
                  <Sliders className="h-4 w-4" />
                </button>
              </div>

              {/* Age Range */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  טווח גילאים: {ageRange[0]} - {ageRange[1]}
                </label>
                <div className="flex space-x-2 space-x-reverse">
                  <input
                    type="range"
                    min="18"
                    max="50"
                    value={ageRange[0]}
                    onChange={(e) => setAgeRange([parseInt(e.target.value), ageRange[1]])}
                    className="flex-1"
                  />
                  <input
                    type="range"
                    min="18"
                    max="50"
                    value={ageRange[1]}
                    onChange={(e) => setAgeRange([ageRange[0], parseInt(e.target.value)])}
                    className="flex-1"
                  />
                </div>
              </div>

              {/* City Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">עיר</label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="all">כל הערים</option>
                  <option value="ירושלים">ירושלים</option>
                  <option value="בני ברק">בני ברק</option>
                  <option value="פתח תקווה">פתח תקווה</option>
                  <option value="אשדוד">אשדוד</option>
                  <option value="חיפה">חיפה</option>
                </select>
              </div>

              {/* Origin Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">עדה</label>
                <select
                  value={selectedOrigin}
                  onChange={(e) => setSelectedOrigin(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="all">כל העדות</option>
                  <option value="אשכנזי">אשכנזי</option>
                  <option value="מרוקו">מרוקו</option>
                  <option value="תימני">תימני</option>
                  <option value="עירקי">עירקי</option>
                  <option value="פרסי">פרסי</option>
                </select>
              </div>

              {/* Min Score */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ציון התאמה מינימלי: {minScore}%
                </label>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={minScore}
                  onChange={(e) => setMinScore(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              {/* Search Button */}
              <button
                disabled={!selectedCandidate}
                className="w-full flex items-center justify-center space-x-2 space-x-reverse px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                <Zap className="h-4 w-4" />
                <span>חפש התאמות</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-3">
          {!selectedCandidate ? (
            <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
              <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">בחר מועמד לחיפוש התאמות</h3>
              <p className="text-gray-600">
                בחר מועמד מהרשימה כדי להתחיל לחפש התאמות מתאימות עבורו
              </p>
            </div>
          ) : (
            <div>
              {/* Results Header */}
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    התאמות עבור {candidates.find(c => c.id == selectedCandidate)?.name}
                  </h2>
                  <p className="text-gray-600 mt-1">
                    נמצאו {matches.length} התאמות איכותיות
                  </p>
                </div>
                
                <div className="flex space-x-2 space-x-reverse">
                  <button className="flex items-center space-x-2 space-x-reverse px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Filter className="h-4 w-4" />
                    <span>מיין לפי</span>
                  </button>
                </div>
              </div>

              {/* Matches Grid */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {matches
                  .filter(match => match.score >= minScore)
                  .map((match) => (
                    <MatchCard key={match.id} match={match} />
                  ))}
              </div>

              {matches.filter(match => match.score >= minScore).length === 0 && (
                <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
                  <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">לא נמצאו התאמות</h3>
                  <p className="text-gray-600">
                    נסה להוריד את הציון המינימלי או לשנות את הפילטרים
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MatchFinder;
