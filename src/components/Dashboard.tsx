import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../lib/useAuth';
import { useTrips } from '../lib/useTrips';
import { LogOut, Plus, MapPin, Calendar, MoreVertical, Map as MapIcon, Loader2 } from 'lucide-react';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import Input from './Input';

export default function Dashboard() {
  const { user } = useAuth();
  const { trips, loading, error, addTrip, deleteTrip } = useTrips(user?.uid);
  const [showAddForm, setShowAddForm] = useState(false);
  
  const [newTrip, setNewTrip] = useState({
    title: '',
    destination: '',
  });

  const handleSignOut = () => {
    signOut(auth);
  };

  const handleAddTrip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTrip.title || !newTrip.destination) return;
    
    await addTrip({
      ...newTrip,
      status: 'planning',
      coverImage: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80', // Default image
    });
    
    setNewTrip({ title: '', destination: '' });
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 w-full font-sans">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
                <MapIcon className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-800 tracking-tight">Traveloop</span>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-slate-600 hidden sm:block">
                {user?.displayName || user?.email}
              </span>
              <button 
                onClick={handleSignOut}
                className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
                title="Sign out"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">My Trips</h1>
            <p className="text-slate-500 mt-1">Manage all your upcoming and past travel plans.</p>
          </div>
          
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors"
          >
            {showAddForm ? 'Cancel' : <><Plus size={18} /> New Trip</>}
          </button>
        </div>

        {/* Add Trip Form (Animated) */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 32 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="overflow-hidden"
            >
              <form onSubmit={handleAddTrip} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Plan a New Adventure</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                    label="Trip Title"
                    placeholder="e.g., Summer in Paris"
                    value={newTrip.title}
                    onChange={e => setNewTrip({...newTrip, title: e.target.value})}
                  />
                  <Input 
                    label="Destination"
                    placeholder="e.g., Paris, France"
                    icon={<MapPin size={18} />}
                    value={newTrip.destination}
                    onChange={e => setNewTrip({...newTrip, destination: e.target.value})}
                  />
                </div>
                <div className="mt-2 flex justify-end">
                  <button 
                    type="submit"
                    disabled={!newTrip.title || !newTrip.destination}
                    className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-medium transition-colors disabled:opacity-50"
                  >
                    Save Trip
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-8 border border-red-100">
            {error}
          </div>
        )}

        {/* Trips Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-24">
            <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
          </div>
        ) : trips.length === 0 ? (
          <div className="text-center py-20 bg-white border border-slate-200 rounded-3xl border-dashed">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapIcon className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">No trips planned yet</h3>
            <p className="text-slate-500 max-w-sm mx-auto mt-2">Start your journey by creating a new travel itinerary. Your data is synced automatically via Firestore.</p>
            <button 
              onClick={() => setShowAddForm(true)}
              className="mt-6 text-primary-600 font-semibold hover:text-primary-700 hover:underline"
            >
              Plan your first trip
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {trips.map((trip) => (
                <motion.div
                  layout
                  key={trip.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow group relative"
                >
                  {/* Delete Button (absolute) */}
                  <button
                    onClick={() => deleteTrip(trip.id)}
                    className="absolute top-3 right-3 bg-black/40 hover:bg-red-500/90 text-white p-2 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all z-10"
                    title="Delete Trip"
                  >
                    <MoreVertical size={16} />
                  </button>

                  <div className="h-44 w-full relative overflow-hidden bg-slate-100">
                    {trip.coverImage ? (
                      <img 
                        src={trip.coverImage} 
                        alt={trip.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300">
                        <MapIcon size={40} />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                    
                    {/* Status badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-white/90 backdrop-blur-sm text-slate-800 capitalize shadow-sm">
                        {trip.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-5">
                    <h3 className="font-bold text-lg text-slate-900 truncate">{trip.title}</h3>
                    
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center gap-2 text-slate-500 text-sm">
                        <MapPin size={16} className="text-slate-400 shrink-0" />
                        <span className="truncate">{trip.destination}</span>
                      </div>
                      
                      {trip.startDate && (
                        <div className="flex items-center gap-2 text-slate-500 text-sm">
                          <Calendar size={16} className="text-slate-400 shrink-0" />
                          <span>Dates pending</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
}
