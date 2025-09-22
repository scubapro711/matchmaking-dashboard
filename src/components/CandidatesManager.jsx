import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  UserPlus, 
  Edit, 
  Eye, 
  Trash2,
  Download,
  Upload,
  MoreVertical,
  Phone,
  MapPin,
  Calendar
} from 'lucide-react';

const CandidatesManager = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGender, setSelectedGender] = useState('all');
  const [selectedOrigin, setSelectedOrigin] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // נתוני דוגמה למועמדים
  const candidatesData = [
    {
      id: 1,
      name: 'דוד כהן',
      age: 28,
      gender: 'זכר',
      city: 'ירושלים',
      origin: 'אשכנזי',
      religious: 'חרדי ליטאי',
      phone: '050-1234567',
      occupation: 'מהנדס תוכנה',
      status: 'פעיל',
      lastUpdate: '2024-01-15'
    },
    {
      id: 2,
      name: 'שרה לוי',
      age: 25,
      gender: 'נקבה',
      city: 'בני ברק',
      origin: 'אשכנזי',
      religious: 'חרדי ליטאי',
      phone: '052-9876543',
      occupation: 'מורה',
      status: 'פעיל',
      lastUpdate: '2024-01-14'
    },
    {
      id: 3,
      name: 'משה רוזן',
      age: 32,
      gender: 'זכר',
      city: 'אשדוד',
      origin: 'מרוקו',
      religious: 'חרדי ספרדי',
      phone: '053-5555555',
      occupation: 'רואה חשבון',
      status: 'פעיל',
      lastUpdate: '2024-01-13'
    },
    {
      id: 4,
      name: 'רחל גולד',
      age: 29,
      gender: 'נקבה',
      city: 'פתח תקווה',
      origin: 'מרוקו',
      religious: 'חרדי ספרדי',
      phone: '054-7777777',
      occupation: 'עורכת דין',
      status: 'לא פעיל',
      lastUpdate: '2024-01-10'
    },
    {
      id: 5,
      name: 'יוסף מלר',
      age: 26,
      gender: 'זכר',
      city: 'חיפה',
      origin: 'תימני',
      religious: 'דתי לאומי',
      phone: '055-9999999',
      occupation: 'רופא',
      status: 'פעיל',
      lastUpdate: '2024-01-12'
    }
  ];

  // סינון המועמדים
  const filteredCandidates = candidatesData.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.occupation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.city.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesGender = selectedGender === 'all' || candidate.gender === selectedGender;
    const matchesOrigin = selectedOrigin === 'all' || candidate.origin === selectedOrigin;
    
    return matchesSearch && matchesGender && matchesOrigin;
  });

  // פגינציה
  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCandidates = filteredCandidates.slice(startIndex, startIndex + itemsPerPage);

  const StatusBadge = ({ status }) => (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
      status === 'פעיל' 
        ? 'bg-green-100 text-green-800' 
        : 'bg-gray-100 text-gray-800'
    }`}>
      {status}
    </span>
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ניהול מועמדים</h1>
          <p className="text-gray-600 mt-1">
            ניהול מאגר המועמדים - {filteredCandidates.length} מתוך {candidatesData.length} מועמדים
          </p>
        </div>
        
        <div className="flex space-x-3 space-x-reverse">
          <button className="flex items-center space-x-2 space-x-reverse px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            <Download className="h-4 w-4" />
            <span>ייצא נתונים</span>
          </button>
          <button className="flex items-center space-x-2 space-x-reverse px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Upload className="h-4 w-4" />
            <span>העלה נתונים</span>
          </button>
          <button className="flex items-center space-x-2 space-x-reverse px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
            <UserPlus className="h-4 w-4" />
            <span>הוסף מועמד</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="חיפוש לפי שם, עיסוק או עיר..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Gender Filter */}
          <select
            value={selectedGender}
            onChange={(e) => setSelectedGender(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="all">כל המגדרים</option>
            <option value="זכר">גברים</option>
            <option value="נקבה">נשים</option>
          </select>

          {/* Origin Filter */}
          <select
            value={selectedOrigin}
            onChange={(e) => setSelectedOrigin(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="all">כל העדות</option>
            <option value="אשכנזי">אשכנזי</option>
            <option value="מרוקו">מרוקו</option>
            <option value="תימני">תימני</option>
            <option value="עירקי">עירקי</option>
            <option value="פרסי">פרסי</option>
          </select>

          {/* Clear Filters */}
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedGender('all');
              setSelectedOrigin('all');
              setCurrentPage(1);
            }}
            className="flex items-center justify-center space-x-2 space-x-reverse px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Filter className="h-4 w-4" />
            <span>נקה מסננים</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  מועמד
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  פרטים
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  מוצא ודתיות
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  יצירת קשר
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  סטטוס
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  פעולות
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedCandidates.map((candidate) => (
                <tr key={candidate.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                          <span className="text-sm font-medium text-purple-600">
                            {candidate.name.charAt(0)}
                          </span>
                        </div>
                      </div>
                      <div className="mr-4">
                        <div className="text-sm font-medium text-gray-900">{candidate.name}</div>
                        <div className="text-sm text-gray-500">{candidate.occupation}</div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <div className="flex items-center space-x-1 space-x-reverse mb-1">
                        <Calendar className="h-3 w-3 text-gray-400" />
                        <span>גיל {candidate.age}</span>
                      </div>
                      <div className="flex items-center space-x-1 space-x-reverse">
                        <MapPin className="h-3 w-3 text-gray-400" />
                        <span>{candidate.city}</span>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <div className="font-medium">{candidate.origin}</div>
                      <div className="text-gray-500">{candidate.religious}</div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-1 space-x-reverse text-sm text-gray-900">
                      <Phone className="h-3 w-3 text-gray-400" />
                      <span>{candidate.phone}</span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={candidate.status} />
                    <div className="text-xs text-gray-500 mt-1">
                      עודכן: {candidate.lastUpdate}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <button className="text-blue-600 hover:text-blue-900 p-1 rounded">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900 p-1 rounded">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900 p-1 rounded">
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900 p-1 rounded">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200">
            <div className="flex-1 flex justify-between sm:hidden">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
              >
                הקודם
              </button>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="mr-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
              >
                הבא
              </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  מציג{' '}
                  <span className="font-medium">{startIndex + 1}</span>
                  {' '}עד{' '}
                  <span className="font-medium">
                    {Math.min(startIndex + itemsPerPage, filteredCandidates.length)}
                  </span>
                  {' '}מתוך{' '}
                  <span className="font-medium">{filteredCandidates.length}</span>
                  {' '}תוצאות
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px space-x-reverse" aria-label="Pagination">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    הקודם
                  </button>
                  
                  {[...Array(totalPages)].map((_, index) => {
                    const page = index + 1;
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                          currentPage === page
                            ? 'z-10 bg-purple-50 border-purple-500 text-purple-600'
                            : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}
                  
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    הבא
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidatesManager;
