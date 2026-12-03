'use client'
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { API, BASE_URL } from "@/lib/api";
import { cn, IsSuccess, Status, StatusList, TimeLocal } from "@/lib/utils";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CheckCircle, Eye, Pen, Plus, Search, X } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Field, FieldGroup } from "@/components/ui/field";
import { ReviewSubmissionSchema } from "@/model/schema";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { zodResolver } from "@hookform/resolvers/zod";
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";

export default function Main() {
    const [data, setData] = useState([])

    const [page, setPage] = useState(1)
    const [search, setSearch] = useState('')
    const [totalPage, setTotalPage] = useState(1)
    const [isSearched, setIsSearched] = useState(false)

    const onFetch = async (clearSearch = false) => {
        try {
            const params = new URLSearchParams({ page })

            if (search && !clearSearch) {
                params.append("search", search)
                setIsSearched(true)
            }

            const res = await API.get(`/api/submissions?${params.toString()}`)

            if (res.data?.data) {
                setData(res.data.data)
                setTotalPage(res.data.meta.totalPages)
            }
        } catch (error) {
            console.error(error)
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
                    <h1>ระบบเเจ้งซ่อม</h1>
                </div>

                <section className="mt-4">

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
                                <TableHead>ผู้ส่งคำขอ</TableHead>
                                <TableHead>สถานะ</TableHead>
                                <TableHead>ผู้รับคำขอร้อง</TableHead>
                                <TableHead>ไฟล์แนบ</TableHead>
                                <TableHead>ขอเมื่อ</TableHead>
                                <TableHead>ดำเนินการ</TableHead>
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
                                        <TableCell>{item.requester_name ?? "-"}</TableCell>
                                        <TableCell className={cn(status.bg_color, status.text_color, "font-medium")}>{status?.label}</TableCell>
                                        <TableCell>{item.reviewer_name ?? "-"}</TableCell>

                                        <TableCell>
                                            {item.fileName ? (
                                                <a href={`${BASE_URL}/public/${item.fileName}`} target="_blank" className="text-blue-500 font-semibold">
                                                    ไฟล์แนบ
                                                </a>
                                            ) : ("-")}
                                        </TableCell>
                                        <TableCell>{TimeLocal(item.createdAt)}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-1">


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
                                                                {/* <h3>}</h3> */}
                                                                <p>{item.description}</p>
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

const Edit = ({ data, reload }) => {
    const [open, setOpen] = useState(false)

    const { handleSubmit, formState: { errors }, reset, control } = useForm({
        resolver: zodResolver(ReviewSubmissionSchema),
        defaultValues: {
            status: data.status || "",
            message: data.message || "",
            note: data.note || ""
        }
    })

    const handle = async (body) => {
        try {
            const res = await API.patch(`/api/submissions/review/${data.submissionId}`, body)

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
                            <Label>สถานะ</Label>
                            <Controller
                                control={control}
                                name="status"
                                render={({ field }) => {
                                    const select = StatusList.find((item) => item.value === field.value);

                                    return (
                                        <Combobox
                                            items={StatusList}
                                            itemToStringLabel={(item) => item.label}
                                            itemToStringValue={(item) => item.value}
                                            value={select ?? null}
                                            onValueChange={(item) => {
                                                field.onChange(item ? item.value : null);
                                            }}
                                        >
                                            <ComboboxInput placeholder="เลือกสถานะ" />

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
                            {errors.status && (
                                <p className="text-error">{errors.status.message}</p>
                            )}
                        </Field>


                        <Field>
                            <Label>ข้อความ</Label>
                            <Controller
                                control={control}
                                name="message"
                                render={({ field }) => (
                                    <Input
                                        {...field}
                                        type="text"
                                        value={field.value}
                                        onChange={field.onChange}

                                    />
                                )}
                            />
                            {errors.message && (
                                <p className="text-error">{errors.message.message}</p>
                            )}
                        </Field>
                        <Field>
                            <Label>หมายเหตุ</Label>
                            <Controller
                                control={control}
                                name="note"
                                render={({ field }) => (
                                    <Input {...field}
                                        type="text"
                                        value={field.value}
                                        onChange={field.onChange}
                                    />
                                )}
                            />
                            {errors.note && (
                                <p className="text-error">{errors.note.message}</p>
                            )}
                        </Field>

                        <div
                            className="flex items-center gap-1 justify-end"
                        >
                            <Button type="button" variant={"outline"} onClick={() => setOpen(false)}>
                                <X size={18} /> ยกเลิก
                            </Button>
                            <Button type="submit">
                                <CheckCircle size={18} />  อัพเดท
                            </Button>
                        </div>
                    </FieldGroup>
                </form>

            </DialogContent>

        </Dialog>
    )
}

