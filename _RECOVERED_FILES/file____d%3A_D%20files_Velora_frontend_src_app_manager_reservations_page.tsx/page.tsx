"use client";

import { useState, useEffect, useMemo } from "react";
import { ReservationTimeline } from "@/components/reservations/ReservationTimeline";
import { OperationalAlerts } from "@/components/reservations/OperationalAlerts";
import { CreateReservationModal } from "@/components/reservations/CreateReservationModal";
import { EditReservationModal } from "@/components/reservations/EditReservationModal";
import { Calendar, Clock, Users, Star, Plus, Search, Filter, Edit2, Trash2, X } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { toast } from "sonner";

export default function ReservationsPage() {
  const token = useAuthStore((state) => state.token);
  const [reservations, setReservations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editReservation, setEditReservation] = useState<any | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Filter/Search state
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const fetchReservations = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/reservations", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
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
    if (token) fetchReservations();
  }, [token]);

  const handleReservationSuccess = () => {
    setIsModalOpen(false);
    fetchReservations();
    toast.success("Reservation successfully created.");
  };

  const handleEditSuccess = () => {
    setEditReservation(null);
    fetchReservations();
    toast.success("Reservation successfully updated.");
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await fetch(`http://localhost:5000/api/reservations/${deleteId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (res.ok) {
        fetchReservations();
        toast.success("Reservation successfully deleted.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setDeleteId(null);
    }
  };

  const filteredReservations = useMemo(() => {
    return reservations.filter((res: any) => {
      const matchesSearch = res.guest_name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            res.id?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "ALL" || res.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [reservations, searchTerm, statusFilter]);

  const stats = useMemo(() => {
    const total = reservations.length;
    const vips = reservations.filter(r => r.vip);
    let peakCongestion = { message: "Occupancy steady. No major peaks expected." };
    let vipArrivals = { message: "No VIPs scheduled for this timeframe." };
    let turnoverRate = { message: "Turnover rate is tracking at standard operational pacing." };

    if (total > 15) {
      peakCongestion.message = `High occupancy alert. ${total} upcoming reservations. Expect kitchen delays.`;
    } else if (total > 8) {
      peakCongestion.message = `Moderate occupancy (${total} reservations). Flow should remain balanced.`;
    }

    if (vips.length > 0) {
      const nextVip = vips[0];
      const timeStr = new Date(nextVip.reservation_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const tableInfo = nextVip.table ? `(T${nextVip.table.tableNumber}) ` : "";
      vipArrivals.message = `${nextVip.guest_name} ${tableInfo}arriving at ${timeStr}. Staff notified.`;
    }

    const seated = reservations.filter(r => r.status === "SEATED").length;
    if (seated > 5) {
      turnoverRate.message = `${seated} tables currently seated. High turnover required in next 90 mins.`;
    }

    return { peakCongestion, vipArrivals, turnoverRate };
  }, [reservations]);

  return (
    <div className="space-y-8 relative">
      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-sm bg-[#121212] border border-red-500/20 shadow-2xl p-6">
            <h3 className="text-lg font-serif text-cream mb-2">Delete Reservation?</h3>
            <p className="text-muted text-sm mb-6 font-light">
              This action cannot be undone. Are you sure you want to remove this reservation?
            </p>
            <div className="flex items-center justify-end gap-3">
              <button 
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 text-sm text-muted hover:text-cream transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleDelete}
                className="px-4 py-2 text-sm bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-colors border border-red-500/50"
              >
                Confirm Delete
              </button>
            </div>
          </div>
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
      <OperationalAlerts stats={stats} />

      {/* Reservation Timeline */}
      <ReservationTimeline reservations={reservations} />

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-surface border border-border p-4 rounded-lg">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input 
            type="text" 
            placeholder="Search by guest name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#121212] border border-border/50 text-cream rounded-none focus:border-[#C4A47C] outline-none py-2 pl-10 pr-4 transition-colors placeholder:text-muted/50 font-light text-sm"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <Filter className="w-4 h-4 text-muted" />
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="flex-1 md:flex-none bg-[#121212] border border-border/50 text-cream rounded-none focus:border-[#C4A47C] outline-none py-2 px-3 transition-colors cursor-pointer font-light text-sm min-w-[150px]"
          >
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="SEATED">Seated</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Reservations Table */}
      <div className="bg-surface border border-border rounded-lg overflow-hidden">
        <div className="border-b border-border p-6">
          <h2 className="text-lg font-serif text-cream">Tonight's Bookings</h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center p-12">
            <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filteredReservations.length === 0 ? (
          <div className="p-12 text-center text-muted">
            No reservations found.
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
                  <th className="text-right p-4 text-[10px] tracking-[0.2em] text-muted uppercase font-medium">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredReservations.map((reservation: any) => (
                  <tr
                    key={reservation.id}
                    className="border-b border-border/50 hover:bg-surface-hover/50 transition-colors group"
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
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => setEditReservation(reservation)}
                          className="p-1.5 text-muted hover:text-[#C4A47C] hover:bg-[#C4A47C]/10 rounded transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setDeleteId(reservation.id)}
                          className="p-1.5 text-muted hover:text-red-400 hover:bg-red-400/10 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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

      <EditReservationModal 
        isOpen={!!editReservation}
        onClose={() => setEditReservation(null)}
        onSuccess={handleEditSuccess}
        reservation={editReservation}
      />
    </div>
  );
}
