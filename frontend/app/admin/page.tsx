"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
    sendPasswordResetEmail,
    updatePassword,
    reauthenticateWithCredential,
    EmailAuthProvider,
    type User,
} from "firebase/auth"
import { deleteDoc, doc, getDoc, setDoc } from "firebase/firestore"
import { upload } from "@vercel/blob/client"
import { toast } from "sonner"
import {
    ArrowDown,
    ArrowLeft,
    ArrowUp,
    Eye,
    ImagePlus,
    KeyRound,
    Loader2,
    LogOut,
    Pencil,
    Plus,
    Star,
    Trash2,
    Check,
    X,
} from "lucide-react"
import { auth, db } from "@/lib/firebase"
import {
    ALBUMS_COLLECTION,
    SECTIONS_COLLECTION,
    albumToGalleryItem,
    builtInSections,
    fetchAlbumDocs,
    fetchCustomSections,
    findSimilarSection,
    formatAlbumDate,
    slugify,
    type AlbumDoc,
    type Section,
} from "@/lib/albums"
import { galleryItems } from "@/lib/gallery-data"
import { resizePhoto } from "@/lib/image-resize"
import { PASSWORD_RULES } from "@/lib/password-rules"
import { GalleryCard } from "@/components/gallery/gallery-card"
import { AlbumView } from "@/components/gallery/album-view"

const NEW_SECTION = "__new__"
const MAX_PHOTOS = 100

/* ───────────────────────── helpers ───────────────────────── */

async function authHeaders(user: User): Promise<Record<string, string>> {
    return { Authorization: `Bearer ${await user.getIdToken()}` }
}

type Photo =
    | { kind: "saved"; src: string; alt: string }
    | { kind: "new"; blob: Blob; previewUrl: string; alt: string }

const photoSrc = (p: Photo) => (p.kind === "saved" ? p.src : p.previewUrl)

interface FormState {
    slug: string | null // null = new album
    title: string
    category: string // section id, or NEW_SECTION while creating one
    newSectionName: string
    date: string
    location: string
    participants: string
    shortDescription: string
    description: string
    photos: Photo[]
    coverIndex: number
    removedUrls: string[]
}

const emptyForm = (): FormState => ({
    slug: null,
    title: "",
    category: "events",
    newSectionName: "",
    date: new Date().toISOString().slice(0, 10),
    location: "",
    participants: "",
    shortDescription: "",
    description: "",
    photos: [],
    coverIndex: 0,
    removedUrls: [],
})

const inputCls =
    "mt-1 w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-deep-blue outline-none focus:border-sky focus:ring-2 focus:ring-sky/20"
const btnPrimary =
    "inline-flex items-center justify-center gap-2 rounded-lg bg-saffron px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-saffron/90 disabled:opacity-50"
const btnSecondary =
    "inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-semibold text-deep-blue transition-colors hover:border-sky hover:text-sky disabled:opacity-50"

/* ───────────────────────── page ───────────────────────── */

export default function AdminPage() {
    const [user, setUser] = useState<User | null | undefined>(undefined)
    const [isAdmin, setIsAdmin] = useState<boolean | null>(null)

    useEffect(
        () =>
            onAuthStateChanged(auth, async (u) => {
                setUser(u)
                setIsAdmin(null)
                if (!u) return
                try {
                    const res = await fetch("/api/admin/me", { headers: await authHeaders(u) })
                    setIsAdmin(res.ok)
                } catch {
                    setIsAdmin(false)
                }
            }),
        []
    )

    if (user === undefined || (user && isAdmin === null)) {
        return <Centered><Loader2 className="h-6 w-6 animate-spin text-sky" /></Centered>
    }
    if (!user) return <LoginForm />
    if (!isAdmin) {
        return (
            <Centered>
                <div className="max-w-sm rounded-2xl border border-border bg-white p-8 text-center">
                    <p className="font-semibold text-deep-blue">This account can&apos;t manage the gallery.</p>
                    <p className="mt-2 text-sm text-muted-foreground">Signed in as {user.email}. Ask Parth to add you.</p>
                    <button className={`${btnSecondary} mt-6`} onClick={() => signOut(auth)}>
                        <LogOut className="h-4 w-4" /> Sign out
                    </button>
                </div>
            </Centered>
        )
    }
    return <Dashboard user={user} />
}

function Centered({ children }: { children: React.ReactNode }) {
    return <div className="flex min-h-[50vh] items-center justify-center px-6">{children}</div>
}

/* ───────────────────────── login ───────────────────────── */

function LoginForm() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [busy, setBusy] = useState(false)

    const submit = async (e: React.FormEvent) => {
        e.preventDefault()
        setBusy(true)
        try {
            await signInWithEmailAndPassword(auth, email.trim(), password)
        } catch {
            toast.error("Wrong email or password.")
        } finally {
            setBusy(false)
        }
    }

    const forgot = async () => {
        if (!email.trim()) return toast.error("Type your email first, then tap “Forgot password”.")
        try {
            await sendPasswordResetEmail(auth, email.trim())
        } catch {
            /* don't reveal whether the account exists */
        }
        toast.success("If this email has an account, a reset link is on its way.")
    }

    return (
        <Centered>
            <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-border bg-white p-8 shadow-sm">
                <h1 className="text-2xl font-bold text-deep-blue font-display">Gallery Admin</h1>
                <p className="mt-1 text-sm text-muted-foreground">Sign in to add or edit albums.</p>
                <label className="mt-6 block text-sm font-medium text-deep-blue">
                    Email
                    <input type="email" required autoComplete="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>
                <label className="mt-4 block text-sm font-medium text-deep-blue">
                    Password
                    <input type="password" required autoComplete="current-password" className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} />
                </label>
                <button type="submit" disabled={busy} className={`${btnPrimary} mt-6 w-full`}>
                    {busy && <Loader2 className="h-4 w-4 animate-spin" />} Sign in
                </button>
                <button type="button" onClick={forgot} className="mt-4 w-full text-center text-sm text-sky hover:underline">
                    Forgot password
                </button>
            </form>
        </Centered>
    )
}

/* ───────────────────────── dashboard ───────────────────────── */

type View = { name: "list" } | { name: "form" } | { name: "preview" } | { name: "password" }

function Dashboard({ user }: { user: User }) {
    const [albums, setAlbums] = useState<{ id: string; data: AlbumDoc }[] | null>(null)
    const [sections, setSections] = useState<Section[]>(builtInSections)
    const [view, setView] = useState<View>({ name: "list" })
    const [form, setForm] = useState<FormState>(emptyForm)

    const reload = useCallback(() => {
        fetchAlbumDocs()
            .then(setAlbums)
            .catch(() => toast.error("Could not load albums."))
        fetchCustomSections()
            .then((custom) => setSections([...builtInSections, ...custom]))
            .catch(() => undefined)
    }, [])
    useEffect(reload, [reload])

    const startNew = () => {
        setForm(emptyForm())
        setView({ name: "form" })
    }

    const startEdit = (id: string, a: AlbumDoc) => {
        setForm({
            slug: id,
            title: a.title,
            category: a.category,
            newSectionName: "",
            date: a.date,
            location: a.location || "",
            participants: a.participants || "",
            shortDescription: a.shortDescription,
            description: a.description,
            photos: a.images.map((img) => ({ kind: "saved", src: img.src, alt: img.alt })),
            coverIndex: a.coverIndex || 0,
            removedUrls: [],
        })
        setView({ name: "form" })
    }

    const removeAlbum = async (id: string, a: AlbumDoc) => {
        if (!window.confirm(`Delete the album “${a.title}” and all ${a.images.length} photos? This can't be undone.`)) return
        try {
            await deleteDoc(doc(db, ALBUMS_COLLECTION, id))
            await fetch("/api/admin/delete-photos", {
                method: "POST",
                headers: { "Content-Type": "application/json", ...(await authHeaders(user)) },
                body: JSON.stringify({ urls: a.images.map((i) => i.src) }),
            })
            toast.success("Album deleted.")
            reload()
        } catch {
            toast.error("Could not delete the album.")
        }
    }

    return (
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-deep-blue font-display">Gallery Admin</h1>
                    <p className="text-sm text-muted-foreground">Signed in as {user.email}</p>
                </div>
                <div className="flex gap-2">
                    <button className={btnSecondary} onClick={() => setView({ name: "password" })}>
                        <KeyRound className="h-4 w-4" /> <span className="hidden sm:inline">Change password</span>
                    </button>
                    <button className={btnSecondary} onClick={() => signOut(auth)}>
                        <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Sign out</span>
                    </button>
                </div>
            </div>

            {view.name === "list" && (
                <AlbumList albums={albums} sections={sections} onNew={startNew} onEdit={startEdit} onDelete={removeAlbum} />
            )}
            {view.name === "form" && (
                <AlbumForm form={form} setForm={setForm} sections={sections} onCancel={() => setView({ name: "list" })} onPreview={() => setView({ name: "preview" })} />
            )}
            {view.name === "preview" && (
                <Preview
                    user={user}
                    form={form}
                    sections={sections}
                    existingIds={(albums || []).map((a) => a.id)}
                    onBack={() => setView({ name: "form" })}
                    onPublished={() => {
                        reload()
                        setView({ name: "list" })
                    }}
                />
            )}
            {view.name === "password" && <ChangePassword user={user} onDone={() => setView({ name: "list" })} />}
        </div>
    )
}

/* ───────────────────────── album list ───────────────────────── */

function AlbumList({
    albums,
    sections,
    onNew,
    onEdit,
    onDelete,
}: {
    albums: { id: string; data: AlbumDoc }[] | null
    sections: Section[]
    onNew: () => void
    onEdit: (id: string, a: AlbumDoc) => void
    onDelete: (id: string, a: AlbumDoc) => void
}) {
    return (
        <div>
            <button className={btnPrimary} onClick={onNew}>
                <Plus className="h-4 w-4" /> New album
            </button>
            <h2 className="mt-8 text-lg font-bold text-deep-blue font-display">Albums added here</h2>
            {albums === null ? (
                <Loader2 className="mt-6 h-5 w-5 animate-spin text-sky" />
            ) : albums.length === 0 ? (
                <p className="mt-4 text-sm text-muted-foreground">No albums yet. Tap “New album” to add the first one.</p>
            ) : (
                <ul className="mt-4 divide-y divide-border rounded-2xl border border-border bg-white">
                    {albums.map(({ id, data }) => (
                        <li key={id} className="flex items-center gap-4 p-4">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={data.images[data.coverIndex]?.src ?? data.images[0]?.src} alt="" className="h-14 w-20 flex-shrink-0 rounded-md bg-muted object-cover" />
                            <div className="min-w-0 flex-1">
                                <p className="truncate font-semibold text-deep-blue">{data.title}</p>
                                <p className="text-xs text-muted-foreground">
                                    {sections.find((s) => s.id === data.category)?.label ?? data.category} · {formatAlbumDate(data.date)} · {data.images.length} photos
                                </p>
                            </div>
                            <Link href={`/gallery/${id}`} target="_blank" className="hidden text-sm text-sky hover:underline sm:inline">
                                View
                            </Link>
                            <button className="rounded-lg p-2 text-deep-blue hover:bg-muted" onClick={() => onEdit(id, data)} aria-label="Edit">
                                <Pencil className="h-4 w-4" />
                            </button>
                            <button className="rounded-lg p-2 text-red-600 hover:bg-red-50" onClick={() => onDelete(id, data)} aria-label="Delete">
                                <Trash2 className="h-4 w-4" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            <p className="mt-6 text-xs text-muted-foreground">
                The older albums that were built into the website ({galleryItems.length}) are not listed here and can&apos;t be changed from this page.
            </p>
        </div>
    )
}

/* ───────────────────────── album form ───────────────────────── */

function AlbumForm({
    form,
    setForm,
    sections,
    onCancel,
    onPreview,
}: {
    form: FormState
    setForm: React.Dispatch<React.SetStateAction<FormState>>
    sections: Section[]
    onCancel: () => void
    onPreview: () => void
}) {
    const [processing, setProcessing] = useState(0)
    const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }))

    const addFiles = async (files: FileList | null) => {
        if (!files?.length) return
        const list = Array.from(files).slice(0, MAX_PHOTOS - form.photos.length)
        if (list.length < files.length) toast.error(`An album can have up to ${MAX_PHOTOS} photos.`)
        setProcessing(list.length)
        for (const file of list) {
            try {
                const blob = await resizePhoto(file)
                const photo: Photo = { kind: "new", blob, previewUrl: URL.createObjectURL(blob), alt: "" }
                setForm((f) => ({ ...f, photos: [...f.photos, photo] }))
            } catch {
                toast.error(`Couldn't read “${file.name}”. Try a JPG or PNG photo.`)
            }
            setProcessing((n) => n - 1)
        }
    }

    const removePhoto = (i: number) =>
        setForm((f) => {
            const p = f.photos[i]
            if (p.kind === "new") URL.revokeObjectURL(p.previewUrl)
            const photos = f.photos.filter((_, j) => j !== i)
            let coverIndex = f.coverIndex
            if (i === coverIndex) coverIndex = 0
            else if (i < coverIndex) coverIndex -= 1
            return { ...f, photos, coverIndex, removedUrls: p.kind === "saved" ? [...f.removedUrls, p.src] : f.removedUrls }
        })

    const movePhoto = (i: number, dir: -1 | 1) =>
        setForm((f) => {
            const j = i + dir
            if (j < 0 || j >= f.photos.length) return f
            const photos = [...f.photos]
            ;[photos[i], photos[j]] = [photos[j], photos[i]]
            const coverIndex = f.coverIndex === i ? j : f.coverIndex === j ? i : f.coverIndex
            return { ...f, photos, coverIndex }
        })

    const setCaption = (i: number, alt: string) =>
        setForm((f) => ({ ...f, photos: f.photos.map((p, j) => (j === i ? { ...p, alt } : p)) }))

    const similar = form.category === NEW_SECTION && form.newSectionName.trim() ? findSimilarSection(form.newSectionName, sections) : undefined

    const missing = [
        !form.title.trim() && "title",
        form.category === NEW_SECTION && (!slugify(form.newSectionName) || similar) && "a new section name",
        !form.date && "date",
        !form.shortDescription.trim() && "short description",
        !form.description.trim() && "full description",
        form.photos.length === 0 && "at least one photo",
    ].filter(Boolean) as string[]

    return (
        <div className="rounded-2xl border border-border bg-white p-5 sm:p-8">
            <button className="mb-6 inline-flex items-center gap-1 text-sm text-sky hover:underline" onClick={onCancel}>
                <ArrowLeft className="h-4 w-4" /> Back to albums
            </button>
            <h2 className="text-xl font-bold text-deep-blue font-display">{form.slug ? "Edit album" : "New album"}</h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-deep-blue sm:col-span-2">
                    Title *
                    <input className={inputCls} value={form.title} maxLength={80} placeholder="e.g. Sports Day 2026" onChange={(e) => set("title", e.target.value)} />
                </label>
                <div className="block text-sm font-medium text-deep-blue">
                    <label>
                        Section *
                        <select className={inputCls} value={form.category} onChange={(e) => set("category", e.target.value)}>
                            {sections.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.label}
                                </option>
                            ))}
                            <option value={NEW_SECTION}>+ Create new section…</option>
                        </select>
                    </label>
                    {form.category === NEW_SECTION && (
                        <div className="mt-2">
                            <input
                                className={inputCls}
                                value={form.newSectionName}
                                maxLength={40}
                                placeholder="New section name, e.g. Cultural Programmes"
                                autoFocus
                                onChange={(e) => set("newSectionName", e.target.value)}
                            />
                            {similar ? (
                                <p className="mt-1 text-xs font-normal text-saffron">
                                    “{similar.label}” already exists.{" "}
                                    <button type="button" className="font-semibold underline" onClick={() => setForm((f) => ({ ...f, category: similar.id, newSectionName: "" }))}>
                                        Use it instead
                                    </button>
                                </p>
                            ) : (
                                <p className="mt-1 text-xs font-normal text-muted-foreground">It appears on the Gallery page once you publish this album.</p>
                            )}
                        </div>
                    )}
                </div>
                <label className="block text-sm font-medium text-deep-blue">
                    Date *
                    <input type="date" className={inputCls} value={form.date} onChange={(e) => set("date", e.target.value)} />
                </label>
                <label className="block text-sm font-medium text-deep-blue">
                    Location
                    <input className={inputCls} value={form.location} maxLength={80} placeholder="e.g. Mencurem, Bicholim" onChange={(e) => set("location", e.target.value)} />
                </label>
                <label className="block text-sm font-medium text-deep-blue">
                    Participants
                    <input className={inputCls} value={form.participants} maxLength={40} placeholder="e.g. 30+ students" onChange={(e) => set("participants", e.target.value)} />
                </label>
                <label className="block text-sm font-medium text-deep-blue sm:col-span-2">
                    Short description * <span className="font-normal text-muted-foreground">(shown on the album card)</span>
                    <input className={inputCls} value={form.shortDescription} maxLength={140} onChange={(e) => set("shortDescription", e.target.value)} />
                </label>
                <label className="block text-sm font-medium text-deep-blue sm:col-span-2">
                    Full description * <span className="font-normal text-muted-foreground">(shown on the album page)</span>
                    <textarea rows={5} className={inputCls} value={form.description} maxLength={3000} onChange={(e) => set("description", e.target.value)} />
                </label>
            </div>

            <div className="mt-8">
                <p className="text-sm font-medium text-deep-blue">Photos * <span className="font-normal text-muted-foreground">({form.photos.length}/{MAX_PHOTOS}) · tap ★ to choose the cover photo</span></p>
                <label className={`${btnSecondary} mt-3 cursor-pointer`}>
                    <ImagePlus className="h-4 w-4" /> Add photos
                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                            addFiles(e.target.files)
                            e.target.value = ""
                        }}
                    />
                </label>
                {processing > 0 && (
                    <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground">
                        <Loader2 className="h-4 w-4 animate-spin" /> Preparing {processing} photo{processing > 1 ? "s" : ""}…
                    </p>
                )}
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {form.photos.map((p, i) => (
                        <div key={photoSrc(p)} className={`overflow-hidden rounded-xl border ${i === form.coverIndex ? "border-gold ring-2 ring-gold" : "border-border"}`}>
                            <div className="relative aspect-[4/3] bg-muted">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={photoSrc(p)} alt="" className="h-full w-full object-cover" />
                                <button
                                    className={`absolute left-1.5 top-1.5 rounded-full p-1.5 ${i === form.coverIndex ? "bg-gold text-white" : "bg-black/50 text-white"}`}
                                    onClick={() => set("coverIndex", i)}
                                    aria-label="Use as cover"
                                    title="Use as cover"
                                >
                                    <Star className="h-3.5 w-3.5" />
                                </button>
                                <button className="absolute right-1.5 top-1.5 rounded-full bg-black/50 p-1.5 text-white" onClick={() => removePhoto(i)} aria-label="Remove photo">
                                    <X className="h-3.5 w-3.5" />
                                </button>
                                <div className="absolute bottom-1.5 right-1.5 flex gap-1">
                                    <button className="rounded-full bg-black/50 p-1.5 text-white disabled:opacity-30" disabled={i === 0} onClick={() => movePhoto(i, -1)} aria-label="Move earlier">
                                        <ArrowUp className="h-3.5 w-3.5" />
                                    </button>
                                    <button className="rounded-full bg-black/50 p-1.5 text-white disabled:opacity-30" disabled={i === form.photos.length - 1} onClick={() => movePhoto(i, 1)} aria-label="Move later">
                                        <ArrowDown className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </div>
                            <input className="w-full border-t border-border px-2 py-1.5 text-xs outline-none" placeholder="Caption (optional)" maxLength={120} value={p.alt} onChange={(e) => setCaption(i, e.target.value)} />
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
                <button className={btnPrimary} disabled={missing.length > 0 || processing > 0} onClick={onPreview}>
                    <Eye className="h-4 w-4" /> Preview
                </button>
                <button className={btnSecondary} onClick={onCancel}>
                    Cancel
                </button>
                {missing.length > 0 && <p className="text-xs text-muted-foreground">Still needed: {missing.join(", ")}</p>}
            </div>
        </div>
    )
}

/* ───────────────────────── preview + publish ───────────────────────── */

function Preview({
    user,
    form,
    sections,
    existingIds,
    onBack,
    onPublished,
}: {
    user: User
    form: FormState
    sections: Section[]
    existingIds: string[]
    onBack: () => void
    onPublished: () => void
}) {
    const [progress, setProgress] = useState<string | null>(null)

    const isNewSection = form.category === NEW_SECTION
    const sectionName = form.newSectionName.trim().replace(/\s+/g, " ")
    const categoryId = isNewSection ? slugify(sectionName) : form.category
    const categoryLabel = isNewSection ? sectionName : sections.find((s) => s.id === form.category)?.label

    const draft: AlbumDoc = useMemo(
        () => ({
            title: form.title.trim(),
            category: categoryId,
            date: form.date,
            location: form.location.trim(),
            participants: form.participants.trim(),
            shortDescription: form.shortDescription.trim(),
            description: form.description.trim(),
            coverIndex: form.coverIndex,
            images: form.photos.map((p) => ({ src: photoSrc(p), alt: p.alt.trim() })),
        }),
        [form, categoryId]
    )
    const item = albumToGalleryItem(form.slug ?? "preview", draft, categoryLabel)

    const publish = async () => {
        try {
            // Pick a web address for a new album, e.g. /gallery/sports-day-2026
            let slug = form.slug
            if (!slug) {
                const taken = new Set([...existingIds, ...galleryItems.map((g) => g.slug)])
                const base = slugify(`${draft.title} ${draft.date.slice(0, 4)}`) || "album"
                slug = base
                for (let n = 2; taken.has(slug) || (await getDoc(doc(db, ALBUMS_COLLECTION, slug))).exists(); n++) slug = `${base}-${n}`
            }

            // Create the new section first (skipped if someone already made it)
            if (isNewSection) {
                const ref = doc(db, SECTIONS_COLLECTION, categoryId)
                if (!(await getDoc(ref)).exists()) await setDoc(ref, { label: sectionName, createdAt: Date.now() })
            }

            const headers = await authHeaders(user)
            const newCount = form.photos.filter((p) => p.kind === "new").length
            let done = 0
            const images: AlbumDoc["images"] = []
            for (const p of form.photos) {
                if (p.kind === "saved") {
                    images.push({ src: p.src, alt: p.alt.trim() })
                    continue
                }
                setProgress(`Uploading photo ${done + 1} of ${newCount}…`)
                const result = await upload(`gallery/${slug}/photo.jpg`, p.blob, {
                    access: "public",
                    handleUploadUrl: "/api/admin/upload",
                    headers,
                    contentType: "image/jpeg",
                })
                images.push({ src: result.url, alt: p.alt.trim() })
                done++
            }

            setProgress("Saving album…")
            const now = Date.now()
            const existing = form.slug ? await getDoc(doc(db, ALBUMS_COLLECTION, slug)) : null
            await setDoc(doc(db, ALBUMS_COLLECTION, slug), {
                ...draft,
                images,
                createdAt: (existing?.data() as AlbumDoc | undefined)?.createdAt ?? now,
                updatedAt: now,
            } satisfies AlbumDoc)

            if (form.removedUrls.length) {
                await fetch("/api/admin/delete-photos", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", ...headers },
                    body: JSON.stringify({ urls: form.removedUrls }),
                }).catch(() => undefined)
            }

            toast.success("Published! The album is now on the Gallery page.")
            onPublished()
        } catch (err) {
            console.error(err)
            toast.error("Publishing failed. Check your internet connection and try again.")
        } finally {
            setProgress(null)
        }
    }

    return (
        <div>
            <div className="sticky top-20 z-30 mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-white/95 p-4 shadow-sm backdrop-blur">
                <button className={btnSecondary} onClick={onBack} disabled={!!progress}>
                    <ArrowLeft className="h-4 w-4" /> Back to edit
                </button>
                <button className={btnPrimary} onClick={publish} disabled={!!progress}>
                    {progress ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                    {form.slug ? "Save changes" : "Publish"}
                </button>
                <span className="text-sm text-muted-foreground">{progress ?? "This is a preview. Nothing is public until you publish."}</span>
            </div>

            <h2 className="text-lg font-bold text-deep-blue font-display">1. Card on the Gallery page</h2>
            <div className="mt-4 max-w-sm">
                <GalleryCard item={item} />
            </div>

            <h2 className="mt-12 text-lg font-bold text-deep-blue font-display">2. Album page</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
                <AlbumView item={item} />
            </div>
        </div>
    )
}

/* ───────────────────────── change password ───────────────────────── */

function ChangePassword({ user, onDone }: { user: User; onDone: () => void }) {
    const [current, setCurrent] = useState("")
    const [next, setNext] = useState("")
    const [confirm, setConfirm] = useState("")
    const [busy, setBusy] = useState(false)
    const ok = next.length >= 6 && next === confirm && current.length > 0

    const submit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!ok || !user.email) return
        setBusy(true)
        try {
            await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, current))
            await updatePassword(user, next)
            toast.success("Password changed.")
            onDone()
        } catch (err) {
            const code = (err as { code?: string }).code || ""
            toast.error(
                code.includes("wrong-password") || code.includes("invalid-credential")
                    ? "Your current password is wrong."
                    : code.includes("password-does-not-meet-requirements")
                      ? "That password isn't strong enough."
                      : "Could not change the password."
            )
        } finally {
            setBusy(false)
        }
    }

    return (
        <form onSubmit={submit} className="max-w-md rounded-2xl border border-border bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-deep-blue font-display">Change password</h2>
            <label className="mt-6 block text-sm font-medium text-deep-blue">
                Current password
                <input type="password" autoComplete="current-password" className={inputCls} value={current} onChange={(e) => setCurrent(e.target.value)} />
            </label>
            <label className="mt-4 block text-sm font-medium text-deep-blue">
                New password
                <input type="password" autoComplete="new-password" className={inputCls} value={next} onChange={(e) => setNext(e.target.value)} />
            </label>
            <p className="mt-3 text-xs text-muted-foreground">At least 6 characters. Tips for a strong password:</p>
            <ul className="mt-1 space-y-1 text-xs">
                {PASSWORD_RULES.map((r) => (
                    <li key={r.label} className={r.test(next) ? "text-green-700" : "text-muted-foreground"}>
                        {r.test(next) ? "✓" : "○"} {r.label}
                    </li>
                ))}
            </ul>
            <label className="mt-4 block text-sm font-medium text-deep-blue">
                Repeat new password
                <input type="password" autoComplete="new-password" className={inputCls} value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            </label>
            {confirm && next !== confirm && <p className="mt-1 text-xs text-red-600">The passwords don&apos;t match.</p>}
            <div className="mt-6 flex gap-3">
                <button type="submit" className={btnPrimary} disabled={!ok || busy}>
                    {busy && <Loader2 className="h-4 w-4 animate-spin" />} Save
                </button>
                <button type="button" className={btnSecondary} onClick={onDone}>
                    Cancel
                </button>
            </div>
        </form>
    )
}
