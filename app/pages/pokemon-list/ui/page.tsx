import { Link } from "react-router";
import { Button } from "~/shared/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "~/shared/ui/card";

export function PokemonListPage() {
	return (
		<div className="p-8 space-y-8 min-h-screen bg-white text-black font-sans">
			<header className="flex justify-between items-center border-b-4 border-black pb-4">
				<h1 className="text-4xl font-bold uppercase tracking-tighter">
					PokeDex / 図鑑一覧
				</h1>
				<nav>
					<Button asChild variant="outline" className="border-4 font-bold">
						<Link to="/types">タイプ相性表へ</Link>
					</Button>
				</nav>
			</header>

			<main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{/* サンプルデータとしてのプレースホルダ */}
				{[1, 4, 7].map((id) => (
					<Card
						key={id}
						className="border-4 border-black shadow-neo-lg hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
					>
						<CardHeader>
							<CardTitle className="text-2xl font-bold">
								Pokemon #{id}
							</CardTitle>
							<CardDescription className="text-gray-600 font-bold">
								Sample Description
							</CardDescription>
						</CardHeader>
						<CardContent className="space-y-4">
							<div className="aspect-square bg-gray-100 border-2 border-black flex items-center justify-center">
								<span className="text-4xl">?</span>
							</div>
							<Button asChild className="w-full border-2 font-bold shadow-neo">
								<Link to={`/pokemon/${id}`}>詳細を見る</Link>
							</Button>
						</CardContent>
					</Card>
				))}
			</main>
		</div>
	);
}
