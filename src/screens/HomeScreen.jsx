import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import recipes from '../data/recipes.js'
import RecipeCard from '../components/RecipeCard.jsx'


const HomeScreen = ({ navigation }) => {
    console.log(recipes)

    return(
        <SafeAreaView style={{flex:1, backgroundColor:"#FFF5E1"}}>
            <ScrollView>
            <View>
                <Text style={styles.title}>Günün Tarifleri</Text>
            </View>

            {
                    recipes.map((product, sıra) => (<RecipeCard yemek={product} key={product.id}/>))
            }
            
        </ScrollView>
    </SafeAreaView>
    )
}  

export default HomeScreen

const styles = StyleSheet.create({

    title:{
      fontSize:30,
      textAlign:"center",
      fontWeight:"900",
      color:"#4B3B2A"
    },


})

    