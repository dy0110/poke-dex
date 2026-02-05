import { Button } from "~/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "~/components/ui/card";

export default function DemoPage() {
    return (
        <div className="p-8 space-y-8 font-sans bg-white min-h-screen text-black">
            <h1 className="text-4xl font-bold border-b-4 border-black pb-2 inline-block mb-4">
                Neobrutalism + Pixel Icons Demo
            </h1>

            <section className="space-y-4">
                <h2 className="text-2xl font-bold underline decoration-4">Buttons</h2>
                <div className="flex flex-wrap gap-4">
                    <Button variant="default">
                        <i className="hn hn-star" /> Default Button
                    </Button>
                    <Button variant="secondary">
                        <i className="hn hn-cog" /> Secondary
                    </Button>
                    <Button variant="outline">
                        <i className="hn hn-search" /> Outline
                    </Button>
                    <Button variant="destructive">
                        <i className="hn hn-trash" /> Destructive
                    </Button>
                </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="border-4 border-black shadow-neo-lg rounded-none">
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold flex items-center gap-2">
                            <i className="hn hn-info-circle" /> Neobrutalism Card
                        </CardTitle>
                        <CardDescription className="text-gray-700 font-bold">
                            Hard shadows and bold borders.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>
                            This card demonstrates the neobrutalist aesthetic combined with pixel icons and the DotGothic16 font.
                        </p>
                        <div className="mt-4 flex gap-4 text-3xl">
                            <i className="hn hn-home" />
                            <i className="hn hn-user" />
                            <i className="hn hn-bell" />
                            <i className="hn hn-cloud" />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full">Action Button</Button>
                    </CardFooter>
                </Card>

                <Card className="border-4 border-black shadow-neo-lg rounded-none bg-yellow-300">
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold">Vibrant Colors</CardTitle>
                        <CardDescription className="text-black font-bold">Using primary colors like yellow.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>
                            Neobrutalism often uses high-contrast, primary colors to create a bold look.
                        </p>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full bg-white">Get Started</Button>
                    </CardFooter>
                </Card>
            </section>
        </div>
    );
}
