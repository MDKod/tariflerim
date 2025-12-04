import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { Clock, Profile2User } from 'iconsax-react-nativejs';

const RecipeCard = ({yemek}) => {

    const navigation = useNavigation();
  return (
    <Pressable
      onPress={() => navigation.navigate('RecipeScreen', {id: yemek.id})}
      style={styles.yemekCard}>
      <Image source={yemek.image} style={styles.yemekImage} />
      <View style={styles.detailsWrapper}>
      <Text style={styles.yemekTitle}>{yemek.title}</Text>

       <View style={styles.detailsRight}>
        <View style={styles.detail}>
            <Profile2User size="20" color="black"/>
            <Text style={styles.detailText}>{yemek.servings}</Text>
        </View>
        <View style={styles.detail}> 
            <Clock size="20" color="black"/>
            <Text style={styles.detailText}>{yemek.prepTime}dk</Text>
            </View>
       
      </View>
      
      
      </View>
    </Pressable>
  )
}

export default RecipeCard

const styles = StyleSheet.create({
    yemekCard:{
        borderWidth:2,
        borderRadius:10,
        borderColor:"rgba(0, 0, 0, 0.15)",
        margin:10,
        backgroundColor:"#f5d9bdff",
        shadowColor:"#000",
        shadowOpacity:0.4,
        shadowRadius:3,
        shadowOffset: { width: 0, height: 3}
    },

    yemekImage:{
        height:195,
        width:"100%",
        borderTopLeftRadius:10,
        borderTopRightRadius:10,
    },

    yemekTitle:{
        paddingHorizontal:10,
        paddingBottom:10,
        fontSize:24,
        marginTop: 15,
        fontWeight:"800",
        color: "rgba(79, 79, 79, 1)",
    },

    detailsWrapper:{
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",
        paddingRight:15

    },

    detailsRight:{
        flexDirection:"row",
        gap:15,
        alignItems:"center",
        justifyContent:"center"

    },
    detail:{
        flexDirection:"row",
        alignItems:"center",
        gap:2

    },
    detailText:{
        fontSize:16,
        fontWeight:"600",
        color:"black",


    }
})
