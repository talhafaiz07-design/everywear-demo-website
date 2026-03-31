"use client";

import { useState } from "react";
import { updateOrderStatus } from "@/app/admin/orders/actions";
import { X, ExternalLink, Download } from "lucide-react";

type OrderItem = { name: string; quantity: number; price: number; size: string; color: string; image?: string };
type OrderAddress = { full_name: string; phone: string; street: string; city: string; district: string; postal_code: string };

export type Order = {
  id: string;
  created_at: string;
  total: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  payment_method: string;
  items: OrderItem[];
  address: OrderAddress;
  users: { name: string; email: string } | null;
};

const STATUS_OPTIONS = [
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Processing" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

export default function OrdersTableClient({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      // Optimistic update
      setOrders(current =>
        current.map(o => (o.id === orderId ? { ...o, status: newStatus as "pending" | "confirmed" | "shipped" | "delivered" | "cancelled" } : o))
      );
      
      const res = await updateOrderStatus(orderId, newStatus);
      if (!res.success) {
        // Revert on failure
        setOrders(current =>
          current.map(o => (o.id === orderId ? { ...o, status: initialOrders.find(io => io.id === orderId)!.status } : o))
        );
        alert(res.error || "Failed to update status");
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const calculateItemsCount = (items: OrderItem[]) => {
    return items.reduce((sum, item) => sum + (item.quantity || 1), 0);
  };

  const exportCSV = () => {
    const headers = ["Order ID", "Date", "Customer Name", "Customer Email", "Phone", "Items Count", "Total", "Payment Method", "Status"];
    const rows = orders.map(o => [
      o.id,
      new Date(o.created_at).toISOString(),
      o.users?.name || o.address?.full_name || "Guest",
      o.users?.email || "N/A",
      o.address?.phone || "N/A",
      calculateItemsCount(o.items),
      o.total,
      o.payment_method.toUpperCase(),
      STATUS_OPTIONS.find(so => so.value === o.status)?.label || o.status
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.map(cell => `"${cell}"`).join(","))].join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `orders_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-heading font-medium">All Orders</h2>
        <button 
          onClick={exportCSV}
          className="flex items-center gap-2 text-sm bg-primary text-primary-foreground px-4 py-2 hover:bg-gold hover:text-white transition-colors"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-widest text-muted-foreground">
              <th className="pb-3 pr-4 font-normal">Order ID</th>
              <th className="pb-3 pr-4 font-normal">Date</th>
              <th className="pb-3 pr-4 font-normal">Customer</th>
              <th className="pb-3 pr-4 font-normal">Items</th>
              <th className="pb-3 pr-4 font-normal">Total</th>
              <th className="pb-3 pr-4 font-normal">Payment</th>
              <th className="pb-3 pr-4 font-normal">Status</th>
              <th className="pb-3 font-normal text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-muted-foreground">No orders found.</td>
              </tr>
            ) : (
             orders.map((order) => {
              const customerName = order.users?.name || order.address?.full_name || "Guest";
              return (
                <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                  <td className="py-4 pr-4 font-mono text-xs">{order.id.slice(0, 8).toUpperCase()}</td>
                  <td className="py-4 pr-4">{new Date(order.created_at).toLocaleDateString("en-BD")}</td>
                  <td className="py-4 pr-4">{customerName}</td>
                  <td className="py-4 pr-4">{calculateItemsCount(order.items)} items</td>
                  <td className="py-4 pr-4">৳{order.total.toLocaleString()}</td>
                  <td className="py-4 pr-4 uppercase text-xs tracking-wider">{order.payment_method}</td>
                  <td className="py-4 pr-4">
                     <select 
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        disabled={updatingId === order.id}
                        className="text-xs bg-transparent border border-border rounded px-2 py-1 outline-none focus:border-gold cursor-pointer"
                     >
                       {STATUS_OPTIONS.map(opt => (
                         <option key={opt.value} value={opt.value}>{opt.label}</option>
                       ))}
                     </select>
                  </td>
                  <td className="py-4 text-right">
                    <button 
                      onClick={() => setSelectedOrder(order)}
                      className="text-xs uppercase tracking-widest flex items-center gap-1 justify-end w-full hover:text-gold transition-colors"
                    >
                      View <ExternalLink className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              )
            })
            )}
          </tbody>
        </table>
      </div>

      {/* Slide-out Order Detail Panel Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex justify-end bg-background/80 backdrop-blur-sm transition-opacity">
          <div className="w-full max-w-md h-full bg-background shadow-2xl overflow-y-auto animate-in slide-in-from-right relative flex flex-col border-l border-border">
            <div className="p-6 border-b border-border flex justify-between items-center sticky top-0 bg-background z-10">
              <h3 className="text-xl font-heading font-semibold">Order #{selectedOrder.id.slice(0,8).toUpperCase()}</h3>
              <button 
                onClick={() => setSelectedOrder(null)} 
                className="p-2 hover:bg-muted rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-8 flex-1">
              
              {/* Timeline / Status */}
              <div>
                 <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Status</h4>
                 <div className="bg-muted/30 p-4 border border-border">
                   <p className="font-medium">{STATUS_OPTIONS.find(o => o.value === selectedOrder.status)?.label || selectedOrder.status}</p>
                   <p className="text-xs text-muted-foreground mt-1">Placed on {new Date(selectedOrder.created_at).toLocaleString()}</p>
                 </div>
              </div>

              {/* Items */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Items</h4>
                <div className="space-y-4">
                  {selectedOrder.items.map((item, i) => (
                    <div key={i} className="flex justify-between items-start gap-4 pb-4 border-b border-border/50 last:border-0 last:pb-0">
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.size} / {item.color}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium">৳{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Details */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Customer & Delivery</h4>
                <div className="bg-muted/30 p-4 border border-border space-y-2 text-sm">
                  <p><span className="text-muted-foreground inline-block w-20">Name:</span> {selectedOrder.address?.full_name}</p>
                  <p><span className="text-muted-foreground inline-block w-20">Phone:</span> {selectedOrder.address?.phone}</p>
                  <p><span className="text-muted-foreground inline-block w-20">Email:</span> {selectedOrder.users?.email || 'Guest'}</p>
                  <p><span className="text-muted-foreground inline-block w-20">Address:</span> {selectedOrder.address?.street}</p>
                  <p><span className="text-muted-foreground inline-block w-20">City:</span> {selectedOrder.address?.city}, {selectedOrder.address?.district} {selectedOrder.address?.postal_code}</p>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Payment Summary</h4>
                <div className="space-y-2 text-sm border border-border p-4 bg-muted/30">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Method</span>
                    <span className="uppercase">{selectedOrder.payment_method}</span>
                  </div>
                  <div className="flex justify-between font-medium pt-2 border-t border-border mt-2">
                    <span>Total</span>
                    <span>৳{selectedOrder.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
