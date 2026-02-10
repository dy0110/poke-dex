import { PokemonDetailPage } from "~/pages/pokemon-detail/ui/page";

export function meta({ params }: { params: { id?: string } }) {
	return [
		{ title: `PokeDex - ポケモン #${params.id} 詳細` },
		{ name: "description", content: "ポケモンの詳細情報を表示します。" },
	];
}

export default function PokemonDetail() {
	return <PokemonDetailPage />;
}
