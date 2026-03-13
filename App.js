import React from 'react';
import { View, Text, Image } from 'react-native';

function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF', flexDirection: 'column', justifyContent: 'space-between' }}>
      
      <View style={{ width: '100%' }}>
        <View style={{ 
          backgroundColor: '#0008a1', 
          paddingVertical: 20, 
          paddingHorizontal: 20, 
          flexDirection: 'row', 
          alignItems: 'flex-end', 
          justifyContent: 'center',
          paddingTop: 40
        }}>
          <Text style={{ color: '#FFFFFF', fontSize: 26, fontWeight: '400', marginRight: 5 }}>GlicNutri</Text>
          <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: 'bold', paddingBottom: 4 }}>CONTROLE DIÁRIO</Text>
        </View>
        <View style={{ backgroundColor: '#2ee0ff', height: 40, width: '100%' }} />
      </View>

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 }}>
        
        <View style={{
          backgroundColor: '#FFFFFF', 
          width: 170, 
          height: 170, 
          borderRadius: 85,
          alignItems: 'center', 
          justifyContent: 'center',
          marginBottom: 50,
          overflow: 'hidden',
          borderWidth: 3,
          borderColor: '#0008a1'
        }}>
          <Image
            source={{ uri: 'https://glicnutri.com/cdn/shop/files/Logotipo_pretoajuste.png?v=1742913905&width=150' }}
            style={{ width: '80%', height: '80%', resizeMode: 'contain' }}
          />
        </View>

        <Text style={{ 
          fontSize: 22, 
          color: '#1A1A1A', 
          textAlign: 'center', 
          fontWeight: '600', 
          lineHeight: 34 
        }}>
          Controle sua dieta,{'\n'}
          monitore a glicose e{'\n'}
          viva muito melhor. Dê{'\n'}
          um passo rumo à{'\n'}
          sua saúde!
        </Text>
      </View>

      <View style={{ backgroundColor: '#0008a1', height: 60, width: '100%' }} />
    </View>
  );
}

export default App;
