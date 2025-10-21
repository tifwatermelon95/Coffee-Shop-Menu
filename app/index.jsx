import { View, Text, StyleSheet, ImageBackground, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React from 'react'
import {Link} from 'expo-router'
import { Fonts } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';

import coffeeImg from "@/assets/images/coffee1.jpg"


const app = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source ={coffeeImg}
        resizeMode="cover"
        style={styles.image}
      >
      <ThemedText type="title" style={[styles.title, {fontFamily: Fonts.mono}]}>Coffee Shop</ThemedText>

      <Link href="/menu" style={{marginHorizontal: 'auto'}} asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>
            Our Menu
          </Text>
        </Pressable>
      </Link>

      <Link href="/contact" style={{marginHorizontal: 'auto'}} asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>
            Contact us
          </Text>
        </Pressable>
      </Link>
      </ImageBackground>

    </SafeAreaView>
  )
}

export default app

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  title: {
    color: 'Black',
    fontSize: 50,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: 'rgba(246, 238, 238, 0.5)',
    marginBottom: 120
  },
  link: {
    color: 'Black',
    fontSize: 50,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: 'rgba(246, 238, 238, 0.5)',
    textDecorationLine: 'underline',
    padding: 5
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 4
  },
  button: {
    height: 60,
    width: 200,
    borderRadius: 20,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 6,
    marginBottom: 30,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center'
  },
  overlay:{
    alignItems: 'center'
  },
  title: {
    textAlign: 'center',
    backgroundColor: 'rgba(246, 238, 238, 0.5)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 40,
    fontSize: 40
  },
})