"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { ConfirmDialog } from "./confirm-dialog";
import { isLive } from "./content-types";
import { ImageField } from "./image-field";
import { api } from "./lib/api";
import { ErrorNotice, Spinner } from "./page-parts";

function initialValues(type, item) {
  return Object.fromEntries(
    type.fields.map((field) => {
      const saved = field.name === "name" ? item && type.name(item) : item?.[field.name];
      return [field.name, saved ?? (item ? "" : field.defaultValue) ?? ""];
    })
  );
}

function validate(type, values, item, picked) {
  const errors = {}; // in the order shown, so focus goes to the first problem
  if (type.image && !item && !picked) errors.image = "Choose a picture.";
  for (const field of type.fields) {
    const value = values[field.name].trim();
    if (field.required && !value) errors[field.name] = `Enter a ${field.label.toLowerCase()}.`;
    else if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errors[field.name] = "Enter a full email address, like name@example.com.";
    } else if (item?.[field.name] && field.keepsOldValue && !value) {
      errors[field.name] = "This can be changed but not left empty.";
    }
  }
  return errors;
}

/** Side panel for adding (item is null) or editing one piece of content. */
export function ContentForm({ type, item, onClose, onSaved }) {
  const [start] = useState(() => initialValues(type, item));
  const [values, setValues] = useState(start);
  const [live, setLive] = useState(item ? isLive(item) : true);
  const [picked, setPicked] = useState(null);
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [discarding, setDiscarding] = useState(false);
  const form = useRef(null);

  const changed =
    picked !== null ||
    live !== (item ? isLive(item) : true) ||
    type.fields.some((field) => values[field.name] !== start[field.name]);

  const setValue = (name, value) => {
    setValues((all) => ({ ...all, [name]: value }));
    setErrors((all) => ({ ...all, [name]: null }));
  };

  const requestClose = () => {
    if (saving) return;
    if (changed) setDiscarding(true);
    else onClose();
  };

  const save = async (event) => {
    event.preventDefault();
    if (saving) return;
    const found = validate(type, values, item, picked);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current.querySelector(first === "image" ? "button" : `#content-${first}`)?.focus();
      return;
    }

    const fields = { status: live ? "active" : "inactive" };
    for (const field of type.fields) {
      if (!(item && field.lockedWhenEditing)) fields[field.name] = values[field.name].trim();
    }
    const request = { method: item ? "PUT" : "POST" };
    if (type.image) {
      request.form = new FormData();
      for (const [name, value] of Object.entries(fields)) request.form.append(name, value);
      if (picked) request.form.append("image", picked.file);
    } else {
      request.json = fields;
    }

    setSaving(true);
    setSaveError(null);
    try {
      await api(item ? `${type.endpoint}/${item.id}` : type.endpoint, request);
      onSaved(values[type.fields[0].name].trim());
    } catch (reason) {
      setSaveError(reason.message);
      setSaving(false);
    }
  };

  return (
    <>
      <Sheet open onOpenChange={(open) => !open && requestClose()}>
        <SheetContent>
          <form ref={form} onSubmit={save} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="border-b border-line py-5 pr-16 pl-6">
              <SheetTitle>{item ? `Edit ${type.one}` : `Add ${type.one}`}</SheetTitle>
              <SheetDescription className="sr-only">
                {item ? type.name(item) : `Fill in the details of the new ${type.one}.`}
              </SheetDescription>
            </div>

            <div className="grid min-h-0 flex-1 content-start gap-5 overflow-y-auto px-6 py-6">
              {type.image && (
                <ImageField
                  spec={type.image}
                  current={item?.image}
                  picked={picked}
                  onPick={setPicked}
                  error={errors.image}
                  setError={(message) => setErrors((all) => ({ ...all, image: message }))}
                  disabled={saving}
                />
              )}
              {type.fields.map((field) => (
                <Field
                  key={field.name}
                  field={field}
                  value={values[field.name]}
                  error={errors[field.name]}
                  locked={item && field.lockedWhenEditing}
                  onChange={(value) => setValue(field.name, value)}
                />
              ))}
              <div className="flex items-center justify-between gap-6 border-t border-line pt-5">
                <div>
                  <Label htmlFor="content-live">Show on website</Label>
                  <p className="text-sm text-muted">{live ? "Visitors can see it." : "Only you can see it, here."}</p>
                </div>
                <Switch id="content-live" checked={live} onCheckedChange={setLive} />
              </div>
            </div>

            <div className="grid gap-3 border-t border-line px-6 py-4">
              {saveError && <ErrorNotice title="Not saved" message={saveError} />}
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={requestClose} disabled={saving}>
                  Cancel
                </Button>
                <Button type="submit" disabled={saving || (item && !changed)}>
                  {saving && <Spinner />}
                  {saving ? "Saving" : item ? "Save changes" : `Add ${type.one}`}
                </Button>
              </div>
            </div>
          </form>
        </SheetContent>
      </Sheet>
      <ConfirmDialog
        open={discarding}
        title="Leave without saving?"
        description="Your changes will be lost."
        cancel="Keep editing"
        confirm="Discard changes"
        onCancel={() => setDiscarding(false)}
        onConfirm={onClose}
      />
    </>
  );
}

function Field({ field, value, error, locked, onChange }) {
  const id = `content-${field.name}`;
  const hint = locked || field.hint;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const shared = {
    id,
    "aria-describedby": describedBy,
    "aria-invalid": error ? true : undefined,
    "aria-required": field.required || undefined,
  };

  let control;
  if (field.options) {
    // Keep a saved value that is no longer on offer, so opening an old item doesn't lose it.
    const known = field.options.some((option) => option.value === value);
    const options = known || !value ? field.options : [...field.options, { value, label: value }];
    control = (
      <Select value={value} onValueChange={(next) => next && onChange(next)}>
        <SelectTrigger {...shared}>
          <SelectValue placeholder="Choose one" />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  } else {
    const Control = field.rows ? Textarea : Input;
    control = (
      <Control
        {...shared}
        type={field.rows ? undefined : field.type ?? "text"}
        rows={field.rows}
        value={value}
        readOnly={Boolean(locked)}
        onChange={(event) => onChange(event.target.value)}
      />
    );
  }

  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>
        {field.label}
        {!field.required && !field.options && <span className="font-normal text-muted"> (optional)</span>}
      </Label>
      {control}
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
