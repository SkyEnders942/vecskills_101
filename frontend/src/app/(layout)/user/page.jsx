'use client'
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger } from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { API, APIUpload } from "@/lib/api";
import { cn, IsSuccess, Status } from "@/lib/utils";
import { Eye, Pen, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { Attachment, SubmissionCreate } from "@/model/schema";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function Main() {
    const [data, setData] = useState([])
    const [open, setOpen] = useState(false)
    const [selectSubId, setSelectSubId] = useState(null)

    const { handleSubmit: handleForm, formState: { errors: formErr }, reset, control: FormControl } = useForm({
        resolver: zodResolver(SubmissionCreate),
        defaultValues: {
            title: "",
            description: "",
        }
    })

    useEffect(() => {
        const onLoad = async () => {
            try {
                const res = await API.get('/api/submissions/me')

                if (res.data?.data) {
                    setData(res.data.data)
                }
            } catch (error) {
                console.error(error)
            }
        }

        onLoad()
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
                                เเจ้งรายการซ่อม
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

                                    <Button type="submit">
                                        <Plus /> เเจ้งซ่อม
                                    </Button>
                                </FieldGroup>
                            </form>

                            {/* <DialogFooter> */}
                            {/* {state === "form" ? (
                                   
                                ) : (
                                    
                                )}

                                <DialogClose>
                                    <X /> ยกเลิก
                                </DialogClose>
                            </DialogFooter> */}
                        </DialogContent>

                    </Dialog>

                </div>

                <section>
                    <h2>ประวัติรายการเเจ้งซ่อม</h2>

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ไอดี</TableHead>
                                <TableHead>หัวข้อ</TableHead>
                                <TableHead>รายละเอียด</TableHead>
                                <TableHead>ผู้รับคำขอร้อง</TableHead>
                                <TableHead>สถานะ</TableHead>
                                <TableHead>ขอเมื่อ</TableHead>
                                <TableHead>อัพเดทล่าสุดเมื่อ</TableHead>
                            </TableRow>
                        </TableHeader>


                        <TableBody>
                            {data && data.map((item, index) => {
                                const status = Status[item.status]

                                console.log(status)

                                return (
                                    <TableRow key={index}>
                                        <TableCell>{item.submissionId}</TableCell>
                                        <TableCell>{item.title}</TableCell>
                                        <TableCell>{item.description}</TableCell>
                                        <TableCell>{item.reviewer_name}</TableCell>
                                        <TableCell className={cn(status.bg_color, status.text_color, "font-medium")}>{status?.label}</TableCell>
                                        <TableCell>{item.createdAt}</TableCell>
                                        <TableCell>{item.updateAt}</TableCell>
                                        <TableCell>
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Eye className="text-neutral-600" />
                                                </DialogTrigger>

                                                <DialogContent>
                                                    <DialogHeader>
                                                        รายการเเจ้งซ่อม
                                                    </DialogHeader>

                                                    <div>
                                                        <h2>{item.title}</h2>
                                                        <h3>{item.description}</h3>

                                                        {item.status === "pending" ? (
                                                            <p>รอดำเนินการ</p>
                                                        ) : (
                                                            <>
                                                                <p>รับคำขอโดยคุณ {item.reviewer_name}</p>
                                                                <div>
                                                                    <p>ข้อความตอบกลับ :</p>
                                                                    <p>{item.message}</p>
                                                                </div>
                                                            </>
                                                        )}
                                                    </div>

                                                    <DialogFooter>
                                                        <DialogClose>
                                                            รับทราบ
                                                        </DialogClose>
                                                    </DialogFooter>
                                                </DialogContent>
                                            </Dialog>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </section>
            </Card>
        </Container >
    )
}