'use client'

import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { useEffect, useState } from "react";
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { CreateUserSchema, EditUserSchema } from "@/model/schema"
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Field, FieldGroup } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { ChartArea, Check, Pen, Plus, Trash } from "lucide-react";
import { toast } from "sonner";
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { cn, IsSuccess, Role, RoleList, TimeLocal } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { API } from "@/lib/api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertDelete } from "@/components/AlertDelete";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { useRouter } from "next/navigation";


export default function Main() {
    const router = useRouter()
    const [data, setData] = useState([])

    const [page, setPage] = useState(1)
    const [search, setSearch] = useState('')
    const [totalPage, setTotalPage] = useState(1)

    const onFetch = async () => {
        try {
            const params = new URLSearchParams({ page })

            if (search && search.length > 0) params.append("search", search)

            const res = await API.get(`/api/users?${params.toString()}`)

            if (res.data?.data) {
                setData(res.data.data)
                setTotalPage(res.data.meta.totalPages)

            }
        } catch (error) {
            console.error(error)
        }
    }

    const onRemove = async (userId) => {
        try {
            const res = await API.delete(`/api/users/${userId}`)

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

    useEffect(() => {

        onFetch()
    }, [])

    return (
        <Container>
            <Card>
                <div className="flex items-center justify-between px-2">
                    <h1>ระบบจัดการผู้ใช้</h1>

                    <div className="flex items-center gap-1">
                        <Button onClick={() => router.push("/admin/dashboard")}>
                            <ChartArea size={18} /> เเดชบอร์ด
                        </Button>
                        <Add reload={onFetch} />
                    </div>
                </div>

                <section className="mt-4">
                    <div className="w-full flex sm:justify-end mb-5">
                        <div className="w-full">
                            <Label>ค้นหา</Label>
                            <div className="flex items-center gap-1">
                                <Input value={search} onChange={(e) => setSearch(e.target.value)} />
                                <Button onClick={onFetch}>ค้นหา</Button>
                            </div>
                        </div>
                    </div>



                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ไอดีผู้ใช้</TableHead>
                                <TableHead>ชื่อนาม-สกุล</TableHead>
                                <TableHead>ชื่อผู้ใช้</TableHead>
                                <TableHead>ระดับสิทธิ์</TableHead>
                                <TableHead>สร้างเมื่อ</TableHead>
                                <TableHead>ดำเนินการ</TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {data && data.map((item, index) => {
                                const key = `${Date.now()}-${item.userId}`

                                return (
                                    <TableRow key={index}>
                                        <TableCell>{item.userId}</TableCell>
                                        <TableCell>{item.fullname}</TableCell>
                                        <TableCell>{item.username}</TableCell>
                                        <TableCell>{Role(item.role)}</TableCell>
                                        <TableCell>{TimeLocal(item.createdAt)}</TableCell>

                                        <TableCell>
                                            <div className="flex items-center gap-1">
                                                <Edit data={item} reload={onFetch} key={key} />
                                                <AlertDelete
                                                    title={"ต้องการลบผู้ใช้นี้?"}
                                                    trigger={<Trash className="text-red-500" size={18} />}
                                                    onHandle={() => onRemove(item.userId)}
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
        </Container>
    )
}

const Add = ({ reload }) => {
    const [open, setOpen] = useState(false)

    const { handleSubmit, formState: { errors }, reset, control } = useForm({
        resolver: zodResolver(CreateUserSchema),
        defaultValues: {
            fullname: '',
            username: '',
            password: '',
            role: '',
        }
    })

    const handle = async (body) => {
        try {
            const res = await API.post("/api/users", body)

            if (IsSuccess(res.status)) {
                setOpen(false)
                toast.success(res.data?.message)

            } else {
                toast.error(res.data?.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "เกิดข้อผิดพลาด")
            console.error(error)
        } finally {
            reload()
            reset()
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>
                <Plus size={18} /> เพิ่มผู้ใช้
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>เพิ่มผู้ใช้</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit(handle)}>
                    <FieldGroup>
                        <Field>
                            <Label>ชื่อนาม-สกุล</Label>
                            <Controller
                                control={control}
                                name="fullname"
                                render={({ field }) => (
                                    <Input
                                        {...field}
                                        type="text"
                                        value={field.value}
                                        onChange={field.onChange}

                                    />
                                )}
                            />
                            {errors.fullname && (
                                <p className="text-error">{errors.fullname.message}</p>
                            )}
                        </Field>
                        <Field>
                            <Label>ชื่อผู้ใช้</Label>
                            <Controller
                                control={control}
                                name="username"
                                render={({ field }) => (
                                    <Input {...field}
                                        type="text"
                                        value={field.value}
                                        onChange={field.onChange}
                                    />
                                )}
                            />
                            {errors.username && (
                                <p className="text-error">{errors.username.message}</p>
                            )}
                        </Field>

                        <Field>
                            <Label>รหัสผ่าน</Label>
                            <Controller
                                control={control}
                                name="password"
                                render={({ field }) => (
                                    <Input {...field}
                                        type="password"
                                        value={field.value}
                                        onChange={field.onChange}
                                    />
                                )}
                            />
                            {errors.password && (
                                <p className="text-error">{errors.password.message}</p>
                            )}
                        </Field>

                        <Field>
                            <Label>ระดับสิทธิ์</Label>
                            <Controller
                                control={control}
                                name="role"
                                render={({ field }) => {
                                    const select = RoleList.find((item) => item.value === field.value);

                                    return (
                                        <Combobox
                                            items={RoleList}
                                            itemToStringLabel={(item) => item.label}
                                            itemToStringValue={(item) => item.value}
                                            value={select ?? null}
                                            onValueChange={(item) => {
                                                field.onChange(item ? item.value : null);
                                            }}
                                        >
                                            <ComboboxInput placeholder="เลือกระดับสิทธิ์" />

                                            <ComboboxContent>
                                                <ComboboxList>
                                                    {(data) => (
                                                        <ComboboxItem key={data.id} value={data}>
                                                            {data.label}
                                                        </ComboboxItem>
                                                    )}
                                                </ComboboxList>
                                            </ComboboxContent>
                                        </Combobox>
                                    )
                                }}
                            />
                            {errors.role && (
                                <p className="text-error">{errors.role.message}</p>
                            )}
                        </Field>

                        <Button type="submit">
                            <Plus size={18} /> เพิ่มผู้ใช้
                        </Button>

                    </FieldGroup>
                </form>

            </DialogContent>

        </Dialog>
    )
}


const Edit = ({ data, reload }) => {
    const [open, setOpen] = useState(false)

    const { handleSubmit, formState: { errors }, reset, control } = useForm({
        resolver: zodResolver(EditUserSchema),
        defaultValues: {
            fullname: data.fullname,
            username: data.username,
            role: data.role,
        }
    })

    const handle = async (body) => {
        try {
            const res = await API.put(`/api/users/${data.userId}`, body)

            if (IsSuccess(res.status)) {
                toast.success(res.data?.message)
                reset()
                setOpen(false)
                reload()
            } else {
                toast.error(res.data?.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "เกิดข้อผิดพลาด")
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
                    <DialogTitle>เเก้ไขข้อมูลผู้ใช้</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit(handle)}>
                    <FieldGroup>
                        <Field>
                            <Label>ชื่อนาม-สกุล</Label>
                            <Controller
                                control={control}
                                name="fullname"
                                render={({ field }) => (
                                    <Input
                                        {...field}
                                        type="text"
                                        value={field.value}
                                        onChange={field.onChange}

                                    />
                                )}
                            />
                            {errors.fullname && (
                                <p className="text-error">{errors.fullname.message}</p>
                            )}
                        </Field>
                        <Field>
                            <Label>ชื่อผู้ใช้</Label>
                            <Controller
                                control={control}
                                name="username"
                                render={({ field }) => (
                                    <Input {...field}
                                        type="text"
                                        value={field.value}
                                        onChange={field.onChange}
                                    />
                                )}
                            />
                            {errors.username && (
                                <p className="text-error">{errors.username.message}</p>
                            )}
                        </Field>

                        <Field>
                            <Label>ระดับสิทธิ์</Label>
                            <Controller
                                control={control}
                                name="role"
                                render={({ field }) => {
                                    const select = RoleList.find((item) => item.value === field.value);

                                    return (
                                        <Combobox
                                            items={RoleList}
                                            itemToStringLabel={(item) => item.label}
                                            itemToStringValue={(item) => item.value}
                                            value={select ?? null}
                                            onValueChange={(item) => {
                                                field.onChange(item ? item.value : null);
                                            }}
                                        >
                                            <ComboboxInput placeholder="เลือกระดับสิทธิ์" />

                                            <ComboboxContent>
                                                <ComboboxList>
                                                    {(data) => (
                                                        <ComboboxItem key={data.id} value={data}>
                                                            {data.label}
                                                        </ComboboxItem>
                                                    )}
                                                </ComboboxList>
                                            </ComboboxContent>
                                        </Combobox>
                                    )
                                }}
                            />
                            {errors.role && (
                                <p className="text-error">{errors.role.message}</p>
                            )}
                        </Field>

                        <Button type="submit">
                            <Check size={18} /> เเก้ไข
                        </Button>
                    </FieldGroup>
                </form>

            </DialogContent>

        </Dialog>
    )
}

