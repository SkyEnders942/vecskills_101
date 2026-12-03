'use client'


import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { API, APIUpload, BASE_URL } from "@/lib/api";
import { cn, IsSuccess, Status, TimeLocal } from "@/lib/utils";
import { Check, CheckCircle, Eye, Pen, Plus, Search, Trash, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { Attachment, SubmissionCreate, SubmissionEdit } from "@/model/schema";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { AlertDelete } from "@/components/AlertDelete";

export default function Main() {
    const [data, setData] = useState([])
    const [open, setOpen] = useState(false)

    const [page, setPage] = useState(1)
    const [search, setSearch] = useState('')
    const [totalPage, setTotalPage] = useState(1)
    const [isSearched, setIsSearched] = useState(false)


    const { handleSubmit: handleForm, formState: { errors: formErr }, reset, control: FormControl } = useForm({
        resolver: zodResolver(SubmissionCreate),
        defaultValues: {
            title: "",
            description: "",
        }
    })

    const onFetch = async (clearSearch = false) => {
        try {
            const params = new URLSearchParams({ page })

            if (search && !clearSearch) {
                params.append("search", search)
                setIsSearched(true)
            }

            const res = await API.get(`/api/submissions/me?${params.toString()}`)

            if (res.data?.data) {
                setData(res.data.data)
                setTotalPage(res.data.meta.totalPages)
            }
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {

        onFetch()
    }, [])

    const handle = async (body) => {
        try {
            const res = await API.post("/api/submissions", {
                title: body.title,
                description: body.description
            })

            if (IsSuccess(res.status)) {
                if (res.data?.data) {
                    await APIUpload.post(`/api/submissions/${res.data.data?.submissionId}/attachment`, {
                        file: body.file
                    })
                }

                setOpen(false)
                onFetch()
                toast.success(res.data.message)
                reset()
            } else {
                toast.error(res.data.message)
            }
        } catch (error) {
            toast.error(error.response.data?.message || "เกิดข้อผิดพลาด")
            console.error(error)
        }
    }

    const onRemove = async (submissionId) => {
        try {
            const res = await API.delete(`/api/submissions/${submissionId}`)

            if (IsSuccess(res.status)) {
                toast.success(res.data?.message)
            } else {
                toast.error(res.data?.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "เกิดข้อผิดพลาด")
            console.error(error)
        } finally {
            onFetch()
        }
    }

    const handleChangePage = (page) => {
        setPage(page)
    }


    useEffect(() => {
        onFetch()
    }, [page])

    return (
        <Container>
            <Card>
                <div className="flex items-center justify-between px-2">
                    <h1>ระบบเเจ้งซ่อม</h1>

                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger>
                            <Plus /> เเจ้งซ่อม
                        </DialogTrigger>

                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>เเจ้งรายการซ่อม</DialogTitle>
                            </DialogHeader>

                            <form onSubmit={handleForm(handle)}>
                                <FieldGroup>
                                    <Field>
                                        <Label>หัวข้อ</Label>
                                        <Controller
                                            control={FormControl}
                                            name="title"
                                            render={({ field }) => (
                                                <Input
                                                    {...field}
                                                    type="text"
                                                    value={field.value}
                                                    onChange={field.onChange}
                                                    placeholder="ระบุหัวข้อ"
                                                />
                                            )}
                                        />
                                        {formErr.title && (
                                            <p className="text-error">{formErr.title.message}</p>
                                        )}
                                    </Field>
                                    <Field>
                                        <Label>รายละเอียด</Label>
                                        <Controller
                                            control={FormControl}
                                            name="description"
                                            render={({ field }) => (
                                                <Input {...field}
                                                    type="text"
                                                    value={field.value}
                                                    onChange={field.onChange}
                                                    placeholder="ระบุรายละเอียด" />
                                            )}
                                        />
                                        {formErr.description && (
                                            <p className="text-error">{formErr.description.message}</p>
                                        )}
                                    </Field>

                                    <Field>
                                        <Label>เเนบไฟล์</Label>
                                        <Controller
                                            control={FormControl}
                                            name="file"
                                            render={({ field }) => (
                                                <Input
                                                    ref={field.ref}
                                                    type="file"

                                                    onChange={(e) => {
                                                        e.preventDefault()
                                                        field.onChange(e.target.files[0] ?? null)
                                                    }}
                                                />
                                            )}
                                        />
                                        {formErr.file && (
                                            <p className="text-error">{formErr.file.message}</p>
                                        )}
                                    </Field>

                                    <div
                                        className="flex items-center gap-1 justify-end"
                                    >
                                        <Button variant={"outline"}>
                                            <X /> ยกเลิก
                                        </Button>
                                        <Button type="submit">
                                            <Plus /> เเจ้งซ่อม
                                        </Button>
                                    </div>
                                </FieldGroup>
                            </form>
                        </DialogContent>

                    </Dialog>

                </div>

                <section className="mt-6">
                    <div className="w-full flex md:justify-end flex-col mb-3">
                        <Label>ค้นหา</Label>
                        <div className="flex items-center gap-1">
                            <Input value={search} onChange={(e) => setSearch(e.target.value)} />
                            {isSearched ? (
                                <Button onClick={() => {
                                    setSearch('')
                                    setIsSearched(false)
                                    onFetch(true)
                                }}><X size={18} /> ล้างการค้นหา</Button>
                            ) : (
                                <Button onClick={() => onFetch()}><Search size={18} /> ค้นหา</Button>
                            )}
                        </div>
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ไอดี</TableHead>
                                <TableHead>หัวข้อ</TableHead>
                                <TableHead>รายละเอียด</TableHead>
                                <TableHead>ผู้รับคำขอร้อง</TableHead>
                                <TableHead>สถานะ</TableHead>
                                <TableHead>ไฟล์แนบ</TableHead>
                                <TableHead>ขอเมื่อ</TableHead>
                                <TableHead>ผลลัพธ์</TableHead>
                            </TableRow>
                        </TableHeader>


                        <TableBody>
                            {data && data.map((item, index) => {
                                const status = Status[item.status]
                                const key = `${Date.now()}-${item.submissionId}`

                                return (
                                    <TableRow key={index}>
                                        <TableCell>{item.submissionId}</TableCell>
                                        <TableCell>{item.title}</TableCell>
                                        <TableCell>{item.description}</TableCell>
                                        <TableCell>{item.reviewer_name ?? "-"}</TableCell>
                                        <TableCell className={cn(status.bg_color, status.text_color, "font-medium")}>{status?.label}</TableCell>
                                        <TableCell>
                                            {item.fileName ? (
                                                <a href={`${BASE_URL}/public/${item.fileName}`} target="_blank" className="text-blue-500 font-semibold">
                                                    ไฟล์แนบ
                                                </a>
                                            ) : ("-")}
                                        </TableCell>
                                        <TableCell>{TimeLocal(item.createdAt)}</TableCell>
                                        <TableCell>
                                            <div className="flex gap-1">
                                                <Dialog>
                                                    <DialogTrigger>
                                                        <Eye size={18} />
                                                    </DialogTrigger>

                                                    <DialogContent>
                                                        <DialogHeader>
                                                            <DialogTitle>{item.title}</DialogTitle>
                                                        </DialogHeader>

                                                        <div className="flex flex-col gap-5">
                                                            <div>
                                                                <p className="text-[14px]">{item.description}</p>
                                                            </div>

                                                            {item.status === "pending" ? (
                                                                <p>สถานะ : รอดำเนินการ</p>
                                                            ) : (
                                                                <>
                                                                    <p>รับคำขอโดยคุณ {item.reviewer_name}</p>
                                                                    <div>
                                                                        <p className="text-[14px] font-semibold">ข้อความตอบกลับ :</p>
                                                                        <p>{item.message}</p>
                                                                    </div>
                                                                </>
                                                            )}

                                                            <p className="mt-2 font-semibold text-[14px]">อัพเดทล่าสุดเมื่อ : {item.updatedAt ? TimeLocal(item.updatedAt) : "-"}</p>
                                                        </div>

                                                        <DialogFooter>
                                                            <DialogClose>
                                                                ปิด
                                                            </DialogClose>
                                                        </DialogFooter>
                                                    </DialogContent>
                                                </Dialog>

                                                <Edit reload={onFetch} data={item} key={key} />

                                                <AlertDelete
                                                    title={"ต้องการลบข้อมูลการเเจ้งนี้?"}
                                                    trigger={<Trash className="text-red-500" size={18} />}
                                                    onHandle={() => onRemove(item.submissionId)}
                                                />
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>

                    <Pagination className="mt-4">
                        <PaginationContent>

                            <PaginationItem>
                                <PaginationPrevious
                                    text="ก่อนหน้า"
                                    onClick={(e) => {
                                        e.preventDefault()
                                        handleChangePage(page - 1)
                                    }}
                                    className={cn(page <= 1 && "pointer-events-none opacity-60")}
                                />
                            </PaginationItem>

                            {Array.from({ length: totalPage }, (_, i) => {
                                const p = i + 1
                                return (
                                    <PaginationItem key={p}>
                                        <PaginationLink
                                            isActive={p === page}
                                            onClick={(e) => {
                                                e.preventDefault()
                                                handleChangePage(p)
                                            }}
                                        >
                                            {p}
                                        </PaginationLink>
                                    </PaginationItem>
                                )
                            })}

                            <PaginationItem>
                                <PaginationNext
                                    text="ถัดไป"
                                    onClick={(e) => {
                                        e.preventDefault()
                                        handleChangePage(page + 1)
                                    }}
                                    className={cn(page >= totalPage && "pointer-events-none opacity-60")}
                                />
                            </PaginationItem>

                        </PaginationContent>
                    </Pagination>
                </section>
            </Card>
        </Container >
    )
}

const Edit = ({ data, reload }) => {
    const [open, setOpen] = useState(false)

    const { handleSubmit, formState: { errors }, reset, control } = useForm({
        resolver: zodResolver(SubmissionEdit),
        defaultValues: {
            title: data.title,
            description: data.description,
        }
    })


    const handle = async (body) => {
        try {
            const res = await API.put(`/api/submissions/${data.submissionId}`, {
                title: body.title,
                description: body.description
            })

            if (IsSuccess(res.status)) {
                if (body.file) {
                    await APIUpload.put(`/api/submissions/${data.submissionId}/attachment`, {
                        file: body.file
                    })
                }

                toast.success(res.data.message)
                reload()
                reset()
                setOpen(false)
            } else {
                toast.error(res.data.message)
            }
        } catch (error) {
            toast.error(error.response.data?.message || "เกิดข้อผิดพลาด")
            console.error(error)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>
                <Pen size={18} />
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>เเก้ไขข้อมูลการเเจ้ง</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit(handle)}>
                    <FieldGroup>
                        <Field>
                            <Label>หัวข้อ</Label>
                            <Controller
                                control={control}
                                name="title"
                                render={({ field }) => (
                                    <Input
                                        {...field}
                                        type="text"
                                        value={field.value}
                                        onChange={field.onChange}
                                        placeholder="ระบุหัวข้อ"
                                    />
                                )}
                            />
                            {errors.title && (
                                <p className="text-error">{errors.title.message}</p>
                            )}
                        </Field>
                        <Field>
                            <Label>รายละเอียด</Label>
                            <Controller
                                control={control}
                                name="description"
                                render={({ field }) => (
                                    <Input {...field}
                                        type="text"
                                        value={field.value}
                                        onChange={field.onChange}
                                        placeholder="ระบุรายละเอียด" />
                                )}
                            />
                            {errors.description && (
                                <p className="text-error">{errors.description.message}</p>
                            )}
                        </Field>

                        <Field>
                            <Label>เเนบไฟล์</Label>
                            <Controller
                                control={control}
                                name="file"
                                render={({ field }) => (
                                    <Input
                                        ref={field.ref}
                                        type="file"

                                        onChange={(e) => {
                                            e.preventDefault()
                                            field.onChange(e.target.files[0] ?? null)
                                        }}
                                    />
                                )}
                            />
                            {errors.file && (
                                <p className="text-error">{errors.file.message}</p>
                            )}
                        </Field>

                        <div
                            className="flex items-center gap-1 justify-end"
                        >
                            <Button type="button" variant={"outline"} onClick={(e) => setOpen(false)}>
                                <X /> ยกเลิก
                            </Button>
                            <Button type="submit">
                                <CheckCircle /> เเก้ไขข้อมูล
                            </Button>
                        </div>
                    </FieldGroup>
                </form>
            </DialogContent>
        </Dialog>
    )
}