'use client'
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { Button } from "@/components/ui/button";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { API } from "@/lib/api";
import { UsersRoundCollaborationIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Area, AreaChart, Bar, BarChart, Line, LineChart, XAxis, YAxis } from "recharts";

export default function Main() {
    const router = useRouter()
    const [data, setData] = useState(null)

    const onFetch = async () => {
        try {
            const res = await API.get(`/api/iot`)

            if (res.data?.data) {
                setData(res.data.data)
            }
        } catch (error) {
            console.error(error)
        }
    }


    useEffect(() => {
        onFetch()
    }, [])

    const config = {
        temperature: { label: "อณุหภูมิ" },
        humidity: { label: "ความชื้น" },
        pressure: { label: "ความดัน" },
    }

    return (
        <Container>
            <Card>
                <div className="flex items-center justify-between px-2 mb-6">
                    <h1>เเดชบอร์ด IOT</h1>

                    <div className="flex items-center gap-1">
                        <Button onClick={() => router.push("/admin")}>
                            <UsersRoundCollaborationIcon size={18} />จัดการผู้ใช้
                        </Button>

                    </div>
                </div>

                <Tabs defaultValue={"1"} >
                    <TabsList variant={"line"}>
                        <TabsTrigger value={"1"}>
                            Stats
                        </TabsTrigger>
                        <TabsTrigger value={"2"}>Area Chart</TabsTrigger>
                        <TabsTrigger value={"3"}>Bar Chart</TabsTrigger>
                        <TabsTrigger value={"4"}>Line Chart</TabsTrigger>
                        <TabsTrigger value={"5"}>Table</TabsTrigger>
                    </TabsList>

                    <TabsContent value={"1"}>
                        <h2 className="mt-4 mb-3" >ค่าเซนเซอร์ในปัจจุบัน</h2>
                        <div className="grid grid-cols-3 gap-2">
                            {data && (
                                <>
                                    <section className="flex flex-col items-center card">
                                        <h2 >อณุหภูมิ</h2>

                                        <span className="text-xl font-bold">
                                            {data[data.length - 1]?.temperature}
                                        </span>
                                    </section>
                                    <section className="flex flex-col items-center card">
                                        <h2 >ความชื้น</h2>

                                        <span className="text-xl font-bold">
                                            {data[data.length - 1]?.humidity}
                                        </span>
                                    </section>
                                    <section className="flex flex-col items-center card">
                                        <h2 >ความดัน</h2>

                                        <span className="text-xl font-bold">
                                            {data[data.length - 1]?.pressure}
                                        </span>
                                    </section>
                                </>
                            )}
                        </div>
                    </TabsContent>

                    <TabsContent value={"2"}>
                        <div className="grid grid-cols-1 md:grid-cols-2 mt-6 gap-6">
                            {data && (
                                <section>
                                    <h2 >อณุหภูมิ</h2>
                                    <ChartContainer config={config} >
                                        <AreaChart
                                            data={data}
                                        >
                                            <YAxis />
                                            <XAxis dataKey={"hour"} />
                                            <Area
                                                dataKey={"temperature"}
                                                type={"natural"}
                                            />

                                            <ChartTooltip
                                                content={<ChartTooltipContent />}
                                            />
                                        </AreaChart>
                                    </ChartContainer>
                                </section>
                            )}

                            {data && (
                                <section>
                                    <h2 >ความชื้น</h2>
                                    <ChartContainer config={config}>
                                        <AreaChart
                                            data={data}
                                        >
                                            <YAxis />
                                            <XAxis dataKey={"hour"} />
                                            <Area
                                                dataKey={"humidity"}
                                                type={"natural"}
                                                fill="var(--color-green-300)"
                                                fillOpacity={0.4}
                                                stroke="var(--color-green-500)"
                                            />

                                            <ChartTooltip
                                                content={<ChartTooltipContent />}
                                            />
                                        </AreaChart>
                                    </ChartContainer>
                                </section>
                            )}

                            {data && (
                                <section>
                                    <h2 >ความดัน</h2>
                                    <ChartContainer config={config}>
                                        <AreaChart
                                            data={data}
                                        >
                                            <YAxis />
                                            <XAxis dataKey={"hour"} />
                                            <Area
                                                dataKey={"pressure"}
                                                type={"natural"}
                                                fill="var(--color-yellow-400)"
                                                fillOpacity={0.3}
                                                stroke="var(--color-yellow-500)"
                                            />

                                            <ChartTooltip
                                                content={<ChartTooltipContent />}
                                            />
                                        </AreaChart>
                                    </ChartContainer>
                                </section>
                            )}
                        </div>
                    </TabsContent>

                    <TabsContent value={"3"}>
                        <div className="grid grid-cols-1 md:grid-cols-2 mt-6 gap-6">
                            {data && (
                                <section>
                                    <h2 >อณุหภูมิ</h2>
                                    <ChartContainer config={config} >
                                        <BarChart
                                            data={data}
                                        >
                                            <YAxis />
                                            <XAxis dataKey={"hour"} />
                                            <Bar
                                                dataKey={"temperature"}
                                                type={"natural"}
                                                fill="var(--color-red-300)"
                                            />

                                            <ChartTooltip
                                                content={<ChartTooltipContent />}
                                            />
                                        </BarChart>
                                    </ChartContainer>
                                </section>
                            )}

                            {data && (
                                <section>
                                    <h2 >ความชื้น</h2>
                                    <ChartContainer config={config}>
                                        <BarChart
                                            data={data}
                                        >
                                            <YAxis />
                                            <XAxis dataKey={"hour"} />
                                            <Bar
                                                dataKey={"humidity"}
                                                type={"natural"}
                                                fill="var(--color-blue-600)"
                                                fillOpacity={0.4}
                                            // stroke="var(--color-green-500)"
                                            />

                                            <ChartTooltip
                                                content={<ChartTooltipContent />}
                                            />
                                        </BarChart>
                                    </ChartContainer>
                                </section>
                            )}

                            {data && (
                                <section>
                                    <h2 >ความดัน</h2>
                                    <ChartContainer config={config}>
                                        <BarChart
                                            data={data}
                                        >
                                            <YAxis />
                                            <XAxis dataKey={"hour"} />
                                            <Bar
                                                dataKey={"pressure"}
                                                type={"natural"}
                                                fill="var(--color-yellow-400)"
                                                fillOpacity={0.3}
                                                stroke="var(--color-yellow-500)"
                                            />

                                            <ChartTooltip
                                                content={<ChartTooltipContent />}
                                            />
                                        </BarChart>
                                    </ChartContainer>
                                </section>
                            )}
                        </div>
                    </TabsContent>

                    <TabsContent value={"4"}>
                        <div className="grid grid-cols-1 md:grid-cols-2 mt-6 gap-6">
                            {data && (
                                <section>
                                    <h2 >อณุหภูมิ</h2>
                                    <ChartContainer config={config} >
                                        <LineChart
                                            data={data}
                                        >
                                            <YAxis />
                                            <XAxis dataKey={"hour"} />
                                            <Line
                                                dataKey={"temperature"}
                                                type={"natural"}
                                                fill="var(--color-red-300)"
                                            />

                                            <ChartTooltip
                                                content={<ChartTooltipContent />}
                                            />
                                        </LineChart>
                                    </ChartContainer>
                                </section>
                            )}

                            {data && (
                                <section>
                                    <h2 >ความชื้น</h2>
                                    <ChartContainer config={config}>
                                        <LineChart
                                            data={data}
                                        >
                                            <YAxis />
                                            <XAxis dataKey={"hour"} />
                                            <Line
                                                dataKey={"humidity"}
                                                type={"natural"}
                                                fill="var(--color-blue-600)"
                                                fillOpacity={0.4}
                                            // stroke="var(--color-green-500)"
                                            />

                                            <ChartTooltip
                                                content={<ChartTooltipContent />}
                                            />
                                        </LineChart>
                                    </ChartContainer>
                                </section>
                            )}

                            {data && (
                                <section>
                                    <h2 >ความดัน</h2>
                                    <ChartContainer config={config}>
                                        <LineChart
                                            data={data}
                                        >
                                            <YAxis />
                                            <XAxis dataKey={"hour"} />
                                            <Line
                                                dataKey={"pressure"}
                                                type={"natural"}
                                                fill="var(--color-yellow-400)"
                                                fillOpacity={0.3}
                                                stroke="var(--color-yellow-500)"
                                            />

                                            <ChartTooltip
                                                content={<ChartTooltipContent />}
                                            />
                                        </LineChart>
                                    </ChartContainer>
                                </section>
                            )}
                        </div>
                    </TabsContent>

                    <TabsContent value={"5"}>
                        <h2 className="mt-4 mb-3" >ค่าเซนเซอร์ในปัจจุบัน</h2>
                        {data && (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>เวลา</TableHead>
                                        <TableHead>อณุหภูมิ</TableHead>
                                        <TableHead>ความชื้น</TableHead>
                                        <TableHead>ความดัน</TableHead>
                                    </TableRow>
                                </TableHeader>
                                
                                <TableBody>
                                    {data.map((item, index) => (
                                        <TableRow key={index}>
                                            <TableCell>{item.hour}</TableCell>
                                            <TableCell>{item.temperature}</TableCell>
                                            <TableCell>{item.humidity}</TableCell>
                                            <TableCell>{item.pressure}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>

                            </Table>
                        )}
                    </TabsContent>
                </Tabs>
            </Card>
        </Container >
    )
}