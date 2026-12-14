import { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type CategoriaMemoria = "Relato" | "Lugar" | "Celebração";

interface Memoria {
  id: number;
  titulo: string;
  comunidade: string;
  categoria: CategoriaMemoria;
  resumo: string;
  ano?: number;
}

// Registros inteiramente fictícios para uso didático.
const MEMORIAS: Memoria[] = [
  {
    id: 1,
    titulo: "História do caminho antigo",
    comunidade: "Comunidade Fictícia A",
    categoria: "Relato",
    resumo: "Um relato simulado sobre caminhos usados entre casas e roçados.",
    ano: 1985,
  },
  {
    id: 2,
    titulo: "Praça das conversas",
    comunidade: "Comunidade Fictícia B",
    categoria: "Lugar",
    resumo: "Uma descrição simulada de um espaço de encontro comunitário.",
    ano: 1992,
  },
  {
    id: 3,
    titulo: "Celebração da colheita",
    comunidade: "Comunidade Fictícia C",
    categoria: "Celebração",
    resumo: "Um registro simulado sobre partilha, música e memória coletiva.",
  },
];

function criarLegenda(memoria: Memoria): string {
  const ano = memoria.ano !== undefined ? ` · ${memoria.ano}` : "";
  return `${memoria.categoria} · ${memoria.comunidade}${ano}`;
}

type CartaoMemoriaProps = {
  memoria: Memoria;
  selecionada: boolean;
  aoSelecionar: (id: number) => void;
};

function CartaoMemoria({
  memoria,
  selecionada,
  aoSelecionar,
}: CartaoMemoriaProps) {
  return (
    <Pressable
      onPress={() => aoSelecionar(memoria.id)}
      accessibilityRole="button"
      accessibilityLabel={`${memoria.titulo}. ${criarLegenda(memoria)}.`}
      accessibilityHint={
        selecionada
          ? "Ative para fechar os detalhes deste registro."
          : "Ative para abrir os detalhes deste registro."
      }
      accessibilityState={{ selected: selecionada }}
      style={({ pressed }) => [
        styles.cartao,
        selecionada && styles.cartaoSelecionado,
        pressed && styles.cartaoPressionado,
      ]}
    >
      <View style={styles.linhaCartao}>
        <View style={[styles.iconeCategoria, selecionada && styles.iconeSelecionado]}>
          <Text style={styles.letraCategoria} accessibilityElementsHidden>
            {memoria.categoria === "Relato"
              ? "R"
              : memoria.categoria === "Lugar"
                ? "L"
                : "C"}
          </Text>
        </View>
        <View style={styles.conteudoCartao}>
          <Text style={styles.tituloCartao}>{memoria.titulo}</Text>
          <Text style={styles.legenda}>{criarLegenda(memoria)}</Text>
          <Text style={styles.acao}>
            {selecionada ? "Selecionado · toque para fechar" : "Toque para conhecer"}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

export default function Index() {
  const [idSelecionada, setIdSelecionada] = useState<number | null>(null);
  const memoriaSelecionada = MEMORIAS.find(
    (memoria) => memoria.id === idSelecionada,
  );

  function alternarSelecao(id: number): void {
    setIdSelecionada((atual) => (atual === id ? null : id));
  }

  return (
    <SafeAreaView style={styles.tela}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <View style={styles.cabecalho}>
          <Text style={styles.marca}>IFMA · PROTÓTIPO DIDÁTICO</Text>
          <Text style={styles.titulo}>Memórias Quilombolas</Text>
          <Text style={styles.introducao}>
            Escolha um registro da coleção. O cartão selecionado fica destacado e
            seus detalhes aparecem abaixo.
          </Text>
        </View>

        <View style={styles.etiquetaColecao}>
          <Text style={styles.etiquetaTexto}>COLEÇÃO DE REGISTROS FICTÍCIOS</Text>
        </View>

        <View style={styles.lista}>
          {MEMORIAS.map((memoria) => (
            <CartaoMemoria
              key={memoria.id}
              memoria={memoria}
              selecionada={memoria.id === idSelecionada}
              aoSelecionar={alternarSelecao}
            />
          ))}
        </View>

        {memoriaSelecionada ? (
          <View
            style={styles.detalhes}
            accessibilityLiveRegion="polite"
            accessibilityLabel="Detalhes do registro selecionado"
          >
            <Text style={styles.rotuloDetalhes}>REGISTRO SELECIONADO</Text>
            <Text style={styles.tituloDetalhes}>
              {memoriaSelecionada.titulo}
            </Text>
            <Text style={styles.textoDetalhes}>
              {memoriaSelecionada.resumo}
            </Text>
            {memoriaSelecionada.ano !== undefined && (
              <Text style={styles.ano}>Ano: {memoriaSelecionada.ano}</Text>
            )}
          </View>
        ) : (
          <View style={styles.estadoVazio}>
            <Text style={styles.vazio}>Nenhum registro selecionado.</Text>
            <Text style={styles.instrucaoVazia}>
              Ative um dos cartões para ler seus detalhes.
            </Text>
          </View>
        )}

        <View style={styles.avisoContainer}>
          <Text style={styles.avisoTitulo}>Sobre esta atividade</Text>
          <Text style={styles.aviso}>
            Os dados são fictícios e não representam comunidades ou acontecimentos
            reais. O conteúdo foi criado somente para fins de aprendizagem.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#F4F8F5" },
  conteudo: { padding: 18, paddingBottom: 36, maxWidth: 760, alignSelf: "center", width: "100%" },
  cabecalho: { backgroundColor: "#075C2F", borderRadius: 18, padding: 20 },
  marca: { color: "#FDE68A", fontSize: 12, fontWeight: "800", letterSpacing: 0.8 },
  titulo: { color: "#FFFFFF", fontSize: 28, fontWeight: "800", marginTop: 8 },
  introducao: { color: "#F0FDF4", fontSize: 16, lineHeight: 24, marginTop: 10 },
  etiquetaColecao: { alignSelf: "flex-start", backgroundColor: "#DCEFE2", borderRadius: 8, marginTop: 18, paddingHorizontal: 12, paddingVertical: 8 },
  etiquetaTexto: { color: "#14532D", fontSize: 12, fontWeight: "800", letterSpacing: 0.4 },
  lista: { marginTop: 12 },
  cartao: {
    backgroundColor: "#FFFFFF",
    borderColor: "#CBD5E1",
    borderRadius: 14,
    borderWidth: 2,
    marginBottom: 12,
    minHeight: 84,
    padding: 14,
  },
  cartaoSelecionado: { backgroundColor: "#ECFDF3", borderColor: "#16803C" },
  cartaoPressionado: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  linhaCartao: { flexDirection: "row", alignItems: "center", gap: 14 },
  iconeCategoria: { backgroundColor: "#E2E8F0", borderRadius: 12, width: 48, height: 48, alignItems: "center", justifyContent: "center" },
  iconeSelecionado: { backgroundColor: "#BBF7D0" },
  letraCategoria: { color: "#14532D", fontSize: 20, fontWeight: "900" },
  conteudoCartao: { flex: 1 },
  tituloCartao: { color: "#0F172A", fontSize: 17, fontWeight: "800" },
  legenda: { color: "#475569", fontSize: 14, lineHeight: 20, marginTop: 4 },
  acao: { color: "#166534", fontSize: 14, fontWeight: "800", marginTop: 8 },
  detalhes: { backgroundColor: "#166534", borderRadius: 14, marginTop: 8, padding: 18 },
  rotuloDetalhes: { color: "#DCFCE7", fontSize: 12, fontWeight: "800", letterSpacing: 0.7 },
  tituloDetalhes: { color: "#FFFFFF", fontSize: 20, fontWeight: "800", marginTop: 6 },
  textoDetalhes: { color: "#F0FDF4", fontSize: 16, lineHeight: 24, marginTop: 10 },
  ano: { color: "#FFFFFF", fontSize: 15, fontWeight: "800", marginTop: 12 },
  estadoVazio: { backgroundColor: "#FFFFFF", borderColor: "#CBD5E1", borderWidth: 1, borderRadius: 12, marginTop: 8, padding: 16 },
  vazio: { color: "#334155", fontSize: 16, fontWeight: "800", textAlign: "center" },
  instrucaoVazia: { color: "#64748B", fontSize: 14, lineHeight: 20, marginTop: 6, textAlign: "center" },
  avisoContainer: { backgroundColor: "#FFF7ED", borderColor: "#FED7AA", borderWidth: 1, borderRadius: 12, marginTop: 20, padding: 14 },
  avisoTitulo: { color: "#9A3412", fontSize: 14, fontWeight: "800" },
  aviso: { color: "#7C2D12", fontSize: 13, lineHeight: 20, marginTop: 6 },
});