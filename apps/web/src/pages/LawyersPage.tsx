import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { Search, MapPin, Star } from 'lucide-react';
import type { Lawyer } from '@connectverse/shared';

export default function LawyersPage() {
  const [searchParams, setSearchParams] = useState({
    q: '',
    specialty: '',
    minRate: '',
    maxRate: '',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['lawyers', searchParams],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchParams.q) params.append('q', searchParams.q);
      if (searchParams.specialty) params.append('specialty', searchParams.specialty);
      if (searchParams.minRate) params.append('minRate', searchParams.minRate);
      if (searchParams.maxRate) params.append('maxRate', searchParams.maxRate);

      const response = await api.get(`/lawyers?${params.toString()}`);
      return response.data.data;
    },
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">חפש עורך דין</h1>

      {/* Search Filters */}
      <div className="card mb-8">
        <div className="grid md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">חיפוש חופשי</label>
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="חפש..."
                className="input pr-10"
                value={searchParams.q}
                onChange={(e) => setSearchParams({ ...searchParams, q: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">תחום התמחות</label>
            <select
              className="input"
              value={searchParams.specialty}
              onChange={(e) => setSearchParams({ ...searchParams, specialty: e.target.value })}
            >
              <option value="">כל התחומים</option>
              <option value="family">משפחה</option>
              <option value="real-estate">נדל״ן</option>
              <option value="criminal">פלילי</option>
              <option value="civil">אזרחי</option>
              <option value="commercial">מסחרי</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">מחיר מינימלי (₪/שעה)</label>
            <input
              type="number"
              placeholder="0"
              className="input"
              value={searchParams.minRate}
              onChange={(e) => setSearchParams({ ...searchParams, minRate: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">מחיר מקסימלי (₪/שעה)</label>
            <input
              type="number"
              placeholder="5000"
              className="input"
              value={searchParams.maxRate}
              onChange={(e) => setSearchParams({ ...searchParams, maxRate: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Results */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">טוען...</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.data?.map((lawyer: any) => (
            <Link
              key={lawyer._id}
              to={`/lawyers/${lawyer._id}`}
              className="card hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={lawyer.userId?.avatarUrl || 'https://via.placeholder.com/80'}
                  alt={lawyer.userId?.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">{lawyer.userId?.name}</h3>
                  <div className="flex items-center gap-1 text-yellow-500 mt-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm">{lawyer.rating?.toFixed(1) || '0.0'}</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-2">{lawyer.bio}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {lawyer.specialties?.map((spec: string) => (
                  <span key={spec} className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">
                    {spec}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{lawyer.regionsServed?.[0] || 'לא צוין'}</span>
                </div>
                <div className="font-semibold text-primary-600">
                  ₪{lawyer.rates?.hourly || 'N/A'}/שעה
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {data?.data?.length === 0 && (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">לא נמצאו תוצאות</p>
        </div>
      )}
    </div>
  );
}

