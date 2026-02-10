import { Link } from "react-router";
import { Button } from "~/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/shared/ui/card";

export function TypeCompatibilityPage() {
	return (
		<div className="p-8 space-y-8 min-h-screen bg-pink-300 text-black font-sans">
			<nav>
				<Button
					asChild
					variant="outline"
					className="border-4 font-bold bg-white"
				>
					<Link to="/">← 図鑑一覧に戻る</Link>
				</Button>
			</nav>

			<main className="max-w-4xl mx-auto">
				<Card className="border-4 border-black shadow-neo-xl bg-white">
					<CardHeader className="border-b-4 border-black bg-pink-500 text-white">
						<CardTitle className="text-4xl font-bold uppercase tracking-tighter text-center">
							タイプ相性表
						</CardTitle>
					</CardHeader>
					<CardContent className="p-8">
						<div className="overflow-x-auto">
							<table className="w-full border-4 border-black text-center font-bold">
								<thead>
									<tr className="bg-gray-200">
										<th className="border-2 border-black p-2">タイプ</th>
										<th className="border-2 border-black p-2">有効</th>
										<th className="border-2 border-black p-2">耐性</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<td className="border-2 border-black p-2 bg-blue-400">
											みず
										</td>
										<td className="border-2 border-black p-2">
											ほのお, じめん, いわ
										</td>
										<td className="border-2 border-black p-2">
											はがね, みず, こおり
										</td>
									</tr>
									<tr>
										<td className="border-2 border-black p-2 bg-red-400">
											ほのお
										</td>
										<td className="border-2 border-black p-2">
											くさ, こおり, むし
										</td>
										<td className="border-2 border-black p-2">
											ほのお, くさ, こおり
										</td>
									</tr>
								</tbody>
							</table>
						</div>
						<p className="mt-8 text-center font-bold italic">
							※ ここに 全18タイプの詳細な相性マトリックスを実装予定です。
						</p>
					</CardContent>
				</Card>
			</main>
		</div>
	);
}
