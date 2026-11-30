"use client"

import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Suspense, useState } from "react";
import { LoginSchema } from "@/model/schema";
import { Button } from "@/components/ui/button";
import { API } from "@/lib/api";
import { IsSuccess } from "@/lib/utils";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function Main() {
    const router = useRouter()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = async (e) => {
        try {
            e.preventDefault()

            const res = await API.post('/api/auth/login', {
                username,
                password
            })

            if (IsSuccess(res.status)) {
                toast.success(res.data.message || "Login Success")

                router.replace(`/${res.data?.data?.role}`)
            }

        } catch (error) {
            toast.error(error.response.data.message || "เกิดข้อผิดพลาดในการเข้าสู่ระบบ")
        }
    }

    return (
        <Suspense>
            <Container>
                <Card className={"min-w-[250px] py-12"}>
                    <form onSubmit={handleSubmit}>

                        <h1>เข้าสู่ระบบ</h1>

                        <FieldGroup>
                            <Field>
                                <Label>ชื่อผู้ใช้</Label>
                                <Input placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                            </Field>

                            <Field>
                                <Label>รหัสผ่าน</Label>
                                <Input placeholder="*********" value={password} onChange={(e) => setPassword(e.target.value)} />
                            </Field>
                        </FieldGroup>

                        <Button type="submit">
                            เข้าสู่ระบบ
                        </Button>

                    </form>
                </Card>
            </Container>
        </Suspense>
    )
}