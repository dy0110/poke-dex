import { PokemonListPage } from "~/pages/pokemon-list/ui/page";

export function meta() {
	return [
		{ title: "PokeDex - 図鑑一覧" },
		{ name: "description", content: "ポケモンの一覧を表示します。" },
	];
}

export default function PokemonList() {
	return <PokemonListPage />;
}
