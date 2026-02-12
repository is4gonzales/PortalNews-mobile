import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity
} from 'react-native';

export default function Home() {
  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.logo}>PortalNews</Text>

        <TextInput
          placeholder="Pesquisar..."
          placeholderTextColor="#999"
          style={styles.search}
        />
      </View>

      {/* HERO */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>
          Notícias, análises e entretenimento — tudo em um só lugar
        </Text>

        <Text style={styles.heroText}>
          Fique por dentro das nossas notícias!
        </Text>

        <TouchableOpacity style={styles.cta}>
          <Text style={styles.ctaText}>Entrar em contato</Text>
        </TouchableOpacity>
      </View>

      {/* CARDS */}
      <View style={styles.cardsContainer}>

        {/* ESPORTES */}
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://thumbs.dreamstime.com/b/campo-de-futebol-roxo-no-estilo-do-grunge-campo-da-rua-de-futebol-32619068.jpg' }}
            style={styles.image}
          />
          <Text style={styles.category}>Esportes</Text>
          <Text style={styles.description}>
            Palmeiras vira contra o rival em jogo polêmico.
          </Text>
        </View>

        {/* NATUREZA */}
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://m.media-amazon.com/images/I/716Ab3dw7sL._AC_UF894,1000_QL80_.jpg' }}
            style={styles.image}
          />
          <Text style={styles.category}>Natureza</Text>
          <Text style={styles.description}>
            Risco de temporais em várias regiões.
          </Text>
        </View>

        {/* GASTRONOMIA */}
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://img.freepik.com/fotos-gratis/vida-morta-de-uma-chavena-de-sobremesa-de-acai-brasileira_23-2150168898.jpg?semt=ais_hybrid&w=740&q=80' }}
            style={styles.image}
          />
          <Text style={styles.category}>Gastronomia</Text>
          <Text style={styles.description}>
            Receitas simples e rápidas para o dia a dia.
          </Text>
        </View>

        {/* ENTRETENIMENTO */}
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMML1omEzubQ0EzIBaApFF4slu8XV1UyZ9eg&s' }}
            style={styles.image}
          />
          <Text style={styles.category}>Entretenimento</Text>
          <Text style={styles.description}>
            O que o público anda comentando.
          </Text>
        </View>

        {/* POLÍTICA */}
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://miscelana.com/wp-content/uploads/2021/10/gettyimages-78146877-612x612-1.jpeg?w=408' }}
            style={styles.image}
          />
          <Text style={styles.category}>Política</Text>
          <Text style={styles.description}>
            As repercussões das decisões recentes.
          </Text>
        </View>

        {/* CLIMA */}
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://e1.pxfuel.com/desktop-wallpaper/605/21/desktop-wallpaper-rain-water-clouds-%E2%98%94%EF%B8%8F-purple-rain.jpg' }}
            style={styles.image}
          />
          <Text style={styles.category}>Clima</Text>
          <Text style={styles.description}>
            Alertas e avisos para regiões do país.
          </Text>
        </View>

      </View>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© PortalNews</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f2f2f2'
  },

  /* HEADER */
  header: {
    backgroundColor: '#4a148c',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20
  },

  logo: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold'
  },

  search: {
    backgroundColor: '#fff',
    marginTop: 12,
    borderRadius: 12,
    padding: 12,
    fontSize: 16
  },

  /* HERO */
  hero: {
    backgroundColor: '#6a1b9a',
    margin: 16,
    borderRadius: 18,
    padding: 22,
    elevation: 5
  },

  heroTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold'
  },

  heroText: {
    color: '#eee',
    marginTop: 10,
    fontSize: 15
  },

  cta: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    marginTop: 18,
    alignItems: 'center'
  },

  ctaText: {
    color: '#6a1b9a',
    fontWeight: 'bold',
    fontSize: 16
  },

  /* CARDS */
  cardsContainer: {
    paddingHorizontal: 16
  },

  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 18,
    marginBottom: 22,
    elevation: 4
  },

  image: {
    width: '100%',
    height: 170,
    borderRadius: 12,
    marginBottom: 12
  },

  category: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 6
  },

  description: {
    color: '#555',
    fontSize: 14
  },

  /* FOOTER */
  footer: {
    alignItems: 'center',
    padding: 25
  },

  footerText: {
    color: '#777'
  }

});
