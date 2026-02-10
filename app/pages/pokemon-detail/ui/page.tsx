import { Link, useParams } from "react-router";
import { Button } from "~/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/shared/ui/card";

export function PokemonDetailPage() {
	const { id } = useParams();

	return (
		<div className="p-8 space-y-8 min-h-screen bg-yellow-400 text-black font-sans">
			<nav>
				<Button
					asChild
					variant="outline"
					className="border-4 font-bold bg-white"
				>
					<Link to="/">← 図鑑一覧に戻る</Link>
				</Button>
			</nav>

			<main className="max-w-2xl mx-auto">
				<Card className="border-4 border-black shadow-neo-xl bg-white">
					<CardHeader className="border-b-4 border-black">
						<CardTitle className="text-4xl font-bold uppercase tracking-tighter text-center">
							Pokemon #{id} 詳細
						</CardTitle>
					</CardHeader>
					<CardContent className="p-8 space-y-6">
						<div className="aspect-square w-64 mx-auto bg-gray-100 border-4 border-black flex items-center justify-center">
							<span className="text-8xl">?</span>
						</div>

						<div className="space-y-4">
							<h3 className="text-2xl font-bold underline decoration-4">
								タイプ
							</h3>
							<div className="flex gap-4">
								<Button asChild className="border-2 font-bold bg-blue-400">
									<Link to="/types">みずタイプ相性確認</Link>
								</Button>
							</div>
						</div>

						<div className="p-4 bg-gray-100 border-2 border-dashed border-black">
							<p className="font-bold">
								ここにポケモンの詳細データ（ステータス、特性など）が表示されます。
							</p>
						</div>
					</CardContent>
				</Card>
			</main>
		</div>
	);
}
