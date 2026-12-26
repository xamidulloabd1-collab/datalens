"use client";
import { useMemo, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { db } from "@/lib/db/schema";
import type { Customer } from "@/lib/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { FormRow, Input, Select, Textarea } from "@/components/ui/FormField";
import { useToast } from "@/components/ui/Toast";
import { uid, formatDate } from "@/lib/utils";

const EMPTY: Omit<Customer, "id" | "createdAt" | "updatedAt"> = {
  name: "", company: "", email: "", phone: "",
  category: "smb", lifecycle: "lead", satisfaction: 70, ownerId: "", notes: "",
};

export default function CustomersPage() {
  const customers = useLiveQuery(() => db.customers.toArray(), []);
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [lifecycleFilter, setLifecycleFilter] = useState<string>("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Customer | null>(null);
  const [form, setForm] = useState(EMPTY);
  const [deleting, setDeleting] = useState<Customer | null>(null);

  const filtered = useMemo(() => {
    if (!customers) return [];
    return customers.filter(c => {
      const q = query.toLowerCase();
      const matchQ = !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);
      const matchLife = !lifecycleFilter || c.lifecycle === lifecycleFilter;
      return matchQ && matchLife;
    });
  }, [customers, query, lifecycleFilter]);

  function openCreate() {
    setEditing(null);
    setForm(EMPTY);
    setModalOpen(true);
  }
  function openEdit(c: Customer) {
    setEditing(c);
    setForm({
      name: c.name, company: c.company ?? "", email: c.email, phone: c.phone ?? "",
      category: c.category, lifecycle: c.lifecycle, satisfaction: c.satisfaction,
      ownerId: c.ownerId ?? "", notes: c.notes ?? "",
    });
    setModalOpen(true);
  }
  async function save() {
    if (!form.name.trim() || !form.email.trim()) {
      toast.push("error", "Name and email are required.");
      return;
    }
    const now = new Date().toISOString();
    if (editing) {
      await db.customers.put({ ...editing, ...form, updatedAt: now });
      toast.push("success", "Customer updated.");
    } else {
      await db.customers.put({
        ...form, id: uid("cust"), createdAt: now, updatedAt: now,
      } as Customer);
      toast.push("success", "Customer created.");
    }
    setModalOpen(false);
  }
  async function remove() {
    if (!deleting) return;
    await db.customers.delete(deleting.id);
    toast.push("success", "Customer deleted.");
    setDeleting(null);
  }

  return (
    <div>
      <PageHeader
        title="Customers"
        description="Customer directory and lifecycle."
        actions={
          <Button variant="primary" size="sm" onClick={openCreate}>
            <Plus size={14} /> New customer
          </Button>
        }
      />

      <Card className="mb-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <Input
              placeholder="Search by name or email…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select
            value={lifecycleFilter}
            onChange={(e) => setLifecycleFilter(e.target.value)}
            className="md:w-48"
          >
            <option value="">All lifecycles</option>
            <option value="lead">Lead</option>
            <option value="prospect">Prospect</option>
            <option value="customer">Customer</option>
            <option value="churned">Churned</option>
          </Select>
        </div>
      </Card>

      <Card>
        <CardHeader title={`Customer Directory (${filtered.length})`} />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink-400 border-b border-white/10">
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Email</th>
                <th className="py-2 pr-4">Category</th>
                <th className="py-2 pr-4">Lifecycle</th>
                <th className="py-2 pr-4">Satisfaction</th>
                <th className="py-2 pr-4">Updated</th>
                <th className="py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-ink-400">
                    No customers match your filters.
                  </td>
                </tr>
              )}
              {filtered.map(c => (
                <tr key={c.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                  <td className="py-2 pr-4 text-ink-100">{c.name}</td>
                  <td className="py-2 pr-4 text-ink-300">{c.email}</td>
                  <td className="py-2 pr-4"><StatusBadge label={c.category} /></td>
                  <td className="py-2 pr-4">
                    <StatusBadge
                      label={c.lifecycle}
                      tone={c.lifecycle === "customer" ? "positive" : c.lifecycle === "churned" ? "danger" : "info"}
                    />
                  </td>
                  <td className="py-2 pr-4 tabular">{c.satisfaction}</td>
                  <td className="py-2 pr-4 text-ink-400 text-xs">{formatDate(c.updatedAt)}</td>
                  <td className="py-2 text-right whitespace-nowrap">
                    <button
                      onClick={() => openEdit(c)}
                      className="p-1.5 rounded hover:bg-white/5 text-ink-300"
                      aria-label="Edit"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => setDeleting(c)}
                      className="p-1.5 rounded hover:bg-coral-500/10 text-coral-400"
                      aria-label="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit customer" : "New customer"}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="primary" size="sm" onClick={save}>Save</Button>
          </>
        }
      >
        <FormRow label="Name" required>
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </FormRow>
        <FormRow label="Company">
          <Input value={form.company ?? ""} onChange={(e) => setForm({ ...form, company: e.target.value })} />
        </FormRow>
        <FormRow label="Email" required>
          <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </FormRow>
        <FormRow label="Phone">
          <Input value={form.phone ?? ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </FormRow>
        <div className="grid grid-cols-2 gap-3">
          <FormRow label="Category">
            <Select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as Customer["category"] })}
            >
              <option value="enterprise">Enterprise</option>
              <option value="smb">SMB</option>
              <option value="startup">Startup</option>
              <option value="individual">Individual</option>
            </Select>
          </FormRow>
          <FormRow label="Lifecycle">
            <Select
              value={form.lifecycle}
              onChange={(e) => setForm({ ...form, lifecycle: e.target.value as Customer["lifecycle"] })}
            >
              <option value="lead">Lead</option>
              <option value="prospect">Prospect</option>
              <option value="customer">Customer</option>
              <option value="churned">Churned</option>
            </Select>
          </FormRow>
        </div>
        <FormRow label="Satisfaction (0–100)">
          <Input
            type="number" min={0} max={100}
            value={form.satisfaction}
            onChange={(e) => setForm({ ...form, satisfaction: Number(e.target.value) })}
          />
        </FormRow>
        <FormRow label="Notes">
          <Textarea value={form.notes ?? ""} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </FormRow>
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={remove}
        title="Delete customer?"
        message={`"${deleting?.name}" will be permanently removed.`}
        confirmLabel="Delete"
      />
    </div>
  );
}
