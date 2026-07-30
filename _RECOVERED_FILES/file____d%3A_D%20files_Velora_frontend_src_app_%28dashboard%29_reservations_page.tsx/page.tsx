"use client";

import { useState, useEffect } from "react";
import { ReservationTimeline } from "@/components/reservations/ReservationTimeline";
import { OperationalAlerts } from "@/components/reservations/OperationalAlerts";
import { CreateReservationModal } from "@/components/reservations/CreateReservationModal";
import { Calendar, Clock, Users, Star, Plus } from "lucide-react";

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [successToast, setSuccessToast] = useState("");

  const fetchReservations = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/reservations");
      const data = await res.json();
      if (data.data) {
        setReservations(data.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleReservationSuccess = () => {
    setIsModalOpen(false);
    fetchReservations();
    setSuccessToast("Reservation successfully confirmed.");
    setTimeout(() => setSuccessToast(""), 4000);
  };

  return (
    <div className="space-y-8 relative">
      {/* Toast Notification */}
      {successToast && (
        <div className="fixed bottom-8 right-8 bg-[#121212] border border-[#C4A47C] text-cream px-6 py-4 shadow-2xl animate-in slide-in-from-bottom-5 z-50">
          <p className="font-light text-sm flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C4A47C]" />
            {successToast}
          </p>
        </div>
      )}

      {/* Page Header */}
      <div className="border-b border-border pb-6 flex justify-between items-end">
        <div>
          <h1 className="font-serif text-4xl font-light text-cream mb-2">
            Reservations
          </h1>
          <p className="text-sm text-muted tracking-wide">
            Tonight's bookings and operational flow
          </p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-[#C4A47C]/10 border border-[#C4A47C]/50 text-[#C4A47C] hover:bg-[#C4A47C] hover:text-[#121212] px-6 py-2.5 transition-all text-sm font-light"
        >
          <Plus size={16} />
          <span>New Reservation</span>
        </button>
      </div>

      {/* Operational Alerts */}
      <OperationalAlerts stats={{}} />

      {/* Reservation Timeline */}
      <ReservationTimeline reservations={reservations} />

      {/* Reservations Table */}
      <div className="bg-surface border border-border rounded-lg overflow-hidden">
        <div className="border-b border-border p-6">
          <h2 className="text-lg font-serif text-cream">Tonight's Bookings</h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center p-12">
            <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : reservations.length === 0 ? (
          <div className="p-12 text-center text-muted">
            No reservations found for tonight.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-surface-hover border-b border-border">
                <tr>
                  <th className="text-left p-4 text-[10px] tracking-[0.2em] text-muted uppercase font-medium">
                    Guest
                  </th>
                  <th className="text-left p-4 text-[10px] tracking-[0.2em] text-muted uppercase font-medium">
                    Time
                  </th>
                  <th className="text-left p-4 text-[10px] tracking-[0.2em] text-muted uppercase font-medium">
                    Party
                  </th>
                  <th className="text-left p-4 text-[10px] tracking-[0.2em] text-muted uppercase font-medium">
                    Table
                  </th>
                  <th className="text-left p-4 text-[10px] tracking-[0.2em] text-muted uppercase font-medium">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((reservation) => (
                  <tr
                    key={reservation.id}
                    className="border-b border-border/50 hover:bg-surface-hover/50 transition-colors"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="text-cream text-sm">
                          {reservation.guest_name}
                        </span>
                        {reservation.vip && (
                          <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-cream-dim text-sm">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(
                          reservation.reservation_time
                        ).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-cream-dim text-sm">
                        <Users className="w-3.5 h-3.5" />
                        {reservation.guest_count}
                      </div>
                    </td>
                    <td className="p-4 text-cream-dim text-sm">
                      {reservation.table
                        ? `T${reservation.table.tableNumber}`
                        : "—"}
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] tracking-wider uppercase font-medium ${
                          reservation.status === "CONFIRMED"
                            ? "bg-success/10 text-success border border-success/20"
                            : reservation.status === "PENDING"
                            ? "bg-gold/10 text-gold border border-gold/20"
                            : reservation.status === "SEATED"
                            ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                            : "bg-muted/10 text-muted border border-muted/20"
                        }`}
                      >
                        {reservation.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <CreateReservationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleReservationSuccess}
      />
    </div>
  );
}
