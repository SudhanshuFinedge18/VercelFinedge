import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getMyRoles } from "@/lib/admin.functions";
import {
  deleteGlobalVariable,
  listGlobalVariablesAdmin,
  upsertGlobalVariable,
  type GlobalVariable,
} from "@/lib/global-variables.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { formatGlobalValue } from "@/lib/global-variables";

type ValueType = GlobalVariable["value_type"];

export const Route = createFileRoute("/_authenticated/admin/global-variables")({
  component: GlobalVariablesPage,
});

const VALUE_TYPES: ValueType[] = ["string", "number", "url", "email", "phone", "text"];

function GlobalVariablesPage() {
  const qc = useQueryClient();
  const meFn = useServerFn(getMyRoles);
  const listFn = useServerFn(listGlobalVariablesAdmin);
  const upsertFn = useServerFn(upsertGlobalVariable);
  const deleteFn = useServerFn(deleteGlobalVariable);

  const { data: me } = useQuery({ queryKey: ["admin", "me"], queryFn: () => meFn() });
  const isAdmin = me?.roles?.includes("admin") ?? false;
  const isEditor = me?.roles?.includes("editor") ?? false;
  const canEditValues = isAdmin || isEditor;

  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["admin", "global_variables"],
    queryFn: () => listFn(),
    enabled: canEditValues,
  });

  const grouped = useMemo(() => {
    const map = new Map<string, GlobalVariable[]>();
    for (const r of rows) {
      const k = r.category || "general";
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(r);
    }
    return Array.from(map.entries());
  }, [rows]);

  const [editing, setEditing] = useState<GlobalVariable | null>(null);
  const [creating, setCreating] = useState(false);

  type UpsertInput = {
    id?: string;
    key: string;
    label: string;
    value: string | null;
    value_type: ValueType;
    display_format: string | null;
    description: string | null;
    category: string;
  };

  const upsertMut = useMutation({
    mutationFn: (input: UpsertInput) => upsertFn({ data: input }) as Promise<unknown>,
    onSuccess: (_r, vars) => {
      toast.success(vars.id ? "Variable updated" : "Variable created");
      setEditing(null);
      setCreating(false);
      qc.invalidateQueries({ queryKey: ["admin", "global_variables"] });
      qc.invalidateQueries({ queryKey: ["global_variables"] });
      qc.invalidateQueries({ queryKey: ["admin", "audit"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const delMut = useMutation({
    mutationFn: (id: string) => deleteFn({ data: { id } }) as Promise<unknown>,
    onSuccess: () => {
      toast.success("Variable deleted");
      qc.invalidateQueries({ queryKey: ["admin", "global_variables"] });
      qc.invalidateQueries({ queryKey: ["global_variables"] });
      qc.invalidateQueries({ queryKey: ["admin", "audit"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  if (!canEditValues) {
    return (
      <div className="text-sm text-muted-foreground">
        Only admins and editors can manage global variables.
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Global Variables</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Edit site-wide values used across the website. Values cache for ~60
            seconds on the public site.
            {!isAdmin && " You can edit existing values; only admins can create or delete."}
          </p>
        </div>
        {isAdmin && (
          <Button onClick={() => setCreating(true)}>
            <Plus className="mr-1.5 h-4 w-4" />
            New variable
          </Button>
        )}
      </div>

      {isLoading && <div className="text-sm text-muted-foreground">Loading…</div>}

      {grouped.map(([cat, items]) => (
        <Card key={cat}>
          <CardHeader>
            <CardTitle className="text-base capitalize">{cat}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {items.map((row) => {
                const preview = formatGlobalValue(row);
                return (
                  <div
                    key={row.id}
                    className="flex flex-col gap-2 px-6 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                          {row.key}
                        </code>
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                          {row.value_type}
                        </span>
                      </div>
                      <div className="mt-1 text-sm font-medium">{row.label}</div>
                      {row.description && (
                        <div className="text-xs text-muted-foreground">
                          {row.description}
                        </div>
                      )}
                      <div className="mt-1 text-sm">
                        {preview ? (
                          <span className="text-foreground">{preview}</span>
                        ) : (
                          <span className="italic text-muted-foreground">empty</span>
                        )}
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditing(row)}
                      >
                        <Pencil className="mr-1 h-3.5 w-3.5" /> Edit
                      </Button>
                      {isAdmin && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            if (confirm(`Delete variable "${row.key}"?`)) {
                              delMut.mutate(row.id);
                            }
                          }}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ))}

      <VariableDialog
        mode="edit"
        open={!!editing}
        initial={editing}
        canEditKey={false}
        onClose={() => setEditing(null)}
        onSubmit={(v) => upsertMut.mutate(v)}
        submitting={upsertMut.isPending}
      />
      <VariableDialog
        mode="create"
        open={creating}
        initial={null}
        canEditKey={true}
        onClose={() => setCreating(false)}
        onSubmit={(v) => upsertMut.mutate(v)}
        submitting={upsertMut.isPending}
      />
    </div>
  );
}

function VariableDialog({
  mode,
  open,
  initial,
  canEditKey,
  onClose,
  onSubmit,
  submitting,
}: {
  mode: "create" | "edit";
  open: boolean;
  initial: GlobalVariable | null;
  canEditKey: boolean;
  onClose: () => void;
  onSubmit: (v: {
    id?: string;
    key: string;
    label: string;
    value: string | null;
    value_type: ValueType;
    display_format: string | null;
    description: string | null;
    category: string;
  }) => void;
  submitting: boolean;
}) {
  const [key, setKey] = useState(initial?.key ?? "");
  const [label, setLabel] = useState(initial?.label ?? "");
  const [value, setValue] = useState(initial?.value ?? "");
  const [valueType, setValueType] = useState<ValueType>(initial?.value_type ?? "string");
  const [displayFormat, setDisplayFormat] = useState(initial?.display_format ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [category, setCategory] = useState(initial?.category ?? "general");

  // Re-sync when the dialog opens with a new row.
  useMemoSync(open, initial, {
    setKey,
    setLabel,
    setValue,
    setValueType,
    setDisplayFormat,
    setDescription,
    setCategory,
  });

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "New variable" : `Edit "${initial?.key ?? ""}"`}
          </DialogTitle>
          <DialogDescription>
            Only the value (and metadata) is editable. The key is the stable
            identifier used in code and cannot be changed once created.
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit({
              id: initial?.id,
              key: key.trim(),
              label: label.trim(),
              value: value === "" ? null : value,
              value_type: valueType,
              display_format: displayFormat.trim() === "" ? null : displayFormat.trim(),
              description: description.trim() === "" ? null : description.trim(),
              category: category.trim() || "general",
            });
          }}
        >
          <Field label="Key">
            <Input
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="aum_total"
              disabled={!canEditKey}
              required
            />
          </Field>
          <Field label="Label">
            <Input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Assets Under Management"
              required
            />
          </Field>
          <Field label="Value">
            {valueType === "text" ? (
              <Textarea
                value={value}
                onChange={(e) => setValue(e.target.value)}
                rows={3}
              />
            ) : (
              <Input value={value} onChange={(e) => setValue(e.target.value)} />
            )}
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Type">
              <Select value={valueType} onValueChange={(v) => setValueType(v as ValueType)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {VALUE_TYPES.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Category">
              <Input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="stats"
              />
            </Field>
          </div>
          <Field
            label="Display format"
            hint="Optional template. Use {value} as placeholder, e.g. '{value} Cr+'"
          >
            <Input
              value={displayFormat}
              onChange={(e) => setDisplayFormat(e.target.value)}
              placeholder="{value}+"
            />
          </Field>
          <Field label="Description">
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
            />
          </Field>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Saving…" : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1">
      <div className="text-xs font-medium text-foreground">{label}</div>
      {children}
      {hint && <div className="text-[11px] text-muted-foreground">{hint}</div>}
    </label>
  );
}

// Reset form state every time the dialog opens with a (possibly new) row.
function useMemoSync(
  open: boolean,
  initial: GlobalVariable | null,
  setters: {
    setKey: (v: string) => void;
    setLabel: (v: string) => void;
    setValue: (v: string) => void;
    setValueType: (v: ValueType) => void;
    setDisplayFormat: (v: string) => void;
    setDescription: (v: string) => void;
    setCategory: (v: string) => void;
  },
) {
  // Using useMemo for a side-effect that runs once per (open,id) transition.
  useMemo(() => {
    if (!open) return;
    setters.setKey(initial?.key ?? "");
    setters.setLabel(initial?.label ?? "");
    setters.setValue(initial?.value ?? "");
    setters.setValueType(initial?.value_type ?? "string");
    setters.setDisplayFormat(initial?.display_format ?? "");
    setters.setDescription(initial?.description ?? "");
    setters.setCategory(initial?.category ?? "general");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initial?.id]);
}
