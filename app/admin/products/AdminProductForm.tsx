"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categoryLabels } from "@/data/products";
import { useCatalogStore } from "@/store/catalog";
import type { Product, ProductCategory } from "@/types";
import { makeProductId } from "@/lib/slug";

const categories: ProductCategory[] = ["lab", "stationery", "sports"];

export function AdminProductForm({ product }: { product?: Product }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(product?.name ?? "");
  const [priceKes, setPriceKes] = useState(product?.priceKes ?? 0);
  const [category, setCategory] = useState<ProductCategory>(product?.category ?? "lab");
  const [shortDescription, setShortDescription] = useState(product?.shortDescription ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const upsertCustom = useCatalogStore((s) => s.upsertCustom);
  const setOverride = useCatalogStore((s) => s.setOverride);

  function reset() {
    setName(product?.name ?? "");
    setPriceKes(product?.priceKes ?? 0);
    setCategory(product?.category ?? "lab");
    setShortDescription(product?.shortDescription ?? "");
    setDescription(product?.description ?? "");
    setImageFile(null);
  }

  function handleSave() {
    if (!name.trim()) return alert("Name required");
    let imageUrl = product?.imageUrl ?? "/images/products/microscope.svg";
    if (imageFile) {
      const reader = new FileReader();
      reader.onload = () => {
        imageUrl = reader.result as string;
        doSave(imageUrl);
      };
      reader.readAsDataURL(imageFile);
    } else {
      doSave(imageUrl);
    }
  }

  function doSave(img: string) {
    if (product) {
      setOverride(product.id, { name: name.trim(), priceKes, category, shortDescription, description, imageUrl: img });
    } else {
      upsertCustom({
        id: makeProductId(name),
        name: name.trim(),
        priceKes,
        category,
        imageUrl: img,
        shortDescription,
        description,
        inStock: true,
      });
    }
    setOpen(false);
    reset();
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) reset(); }}>
      <DialogTrigger asChild>
        <Button variant={product ? "ghost" : "default"} size={product ? "icon" : "default"}>
          {product ? "Edit" : <><Plus className="mr-2 size-4" /> Add product</>}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{product ? "Edit product" : "Add product"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          <div>
            <Label>Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Product name" />
          </div>
          <div>
            <Label>Price (KES)</Label>
            <Input type="number" value={priceKes} onChange={(e) => setPriceKes(parseInt(e.target.value, 10) || 0)} />
          </div>
          <div>
            <Label>Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as ProductCategory)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {categories.map((c) => <SelectItem key={c} value={c}>{categoryLabels[c]}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Image</Label>
            <Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] ?? null)} />
          </div>
          <div>
            <Label>Short description</Label>
            <Input value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} />
          </div>
          <div>
            <Label>Description</Label>
            <Input value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <Button onClick={handleSave}>Save</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
