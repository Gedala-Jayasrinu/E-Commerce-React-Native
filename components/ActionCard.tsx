// import React from 'react';
// import { StyleSheet, Text, View, Image, TouchableOpacity, Linking } from 'react-native';

// export default function ActionCard() {

//   const openWebsite = (link: string) => {
//     Linking.openURL(link);
//   };

//   return (
//     <View style={styles.card}>
//       <Image
//         style={styles.image}
//         source={{ uri: 'https://picsum.photos/300' }}
//       />

//       <View style={styles.content}>
//         <Text style={styles.title}>React Native Basics</Text>
//         <Text style={styles.description}>
//           Learn how to build mobile apps using React Native. Simple and powerful.
//         </Text>

//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => openWebsite('https://reactnative.dev')}
//         >
//           <Text style={styles.btnText}>Read More</Text>
//         </TouchableOpacity>

//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: '#fff',
//     margin: 15,
//     borderRadius: 10,
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOpacity: 0.15,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 2 },
//   },
//   image: {
//     height: 150,
//     width: '100%',
//     borderTopLeftRadius: 10,
//     borderTopRightRadius: 10,
//   },
//   content: {
//     padding: 12,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: '700',
//     marginBottom: 6,
//   },
//   description: {
//     fontSize: 14,
//     color: '#555',
//     marginBottom: 12,
//   },
//   button: {
//     backgroundColor: '#2196F3',
//     paddingVertical: 8,
//     borderRadius: 6,
//     alignItems: 'center',
//   },
//   btnText: {
//     color: '#fff',
//     fontWeight: '600',
//   },
// });
