import { Dimensions,Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context' 
import recipes from '../data/recipes';
import { ArrowLeft2, Clock, Profile2User, RecordCircle} from 'iconsax-react-nativejs';


const RecipeScreen = ({route, navigation}) => {

  const id = route.params.id;

  const recipe = recipes.find((item) => item.id == id)

  return (
     <SafeAreaView style={{flex: 1, backgroundColor:"#FFF5E1"}}>
      {/*Resmin kapsayıcısı*/}
      <View style={{position:"relative"}}>
          <Image source ={recipe.image} style={styles.image} resizeMode='stretch'/>
         
          {/*Resmin üzerinde yüzen buton*/}
          <TouchableOpacity style={styles.floatBtn}
          onPress={()=>navigation.goBack()}>
          <ArrowLeft2 size="42" color="#c24d2aff"/>
          </TouchableOpacity>
           </View>
            {/*Ürün ismi*/}
            <Text style={styles.recipeName}>{recipe.title}</Text>

           {/*Geri kalan detay alanları*/}
           <ScrollView style={{flex: 1}}>
            {/*Ürün açıklaması*/}
            <Text style={styles.description}>
              {recipe.description}
            </Text>

            {/*Kaç kişilik ve hazırlanma süresi kutucukları*/}

            <View style={styles.detailBoxContainer}>
              <View style={styles.detailBox}>
            <Profile2User size="20" color="black"/>
            <Text style={styles.detailText}>{recipe.servings}</Text>
              </View>
               <View style={styles.detailBox}>
            <Clock size="20" color="black"/>
            <Text style={styles.detailText}>{recipe.prepTime}dk</Text>
              </View>
            </View>

            <View>
              <Text style={styles.ingredientTitle}>Gerekli Malzemeler</Text>
              {recipe.ingredients.map((item, key) => (
                <View style={{flexDirection:"row",alignItems:"center", gap:5, paddingHorizontal:20}} 
                key={key}>
 
             
              <RecordCircle size="14" color="gray" variant='Bulk'/>
              
                  <Text style={styles.ingredientText}>{item}</Text>
                  </View>
                ))
                }
            </View>

           </ScrollView>
        </SafeAreaView>
  )
}

export default RecipeScreen

const styles = StyleSheet.create({

  image:{
    width: Dimensions.get('screen').width,
    height: Dimensions.get('screen').height *0.25,
    borderBottomWidth:5,
    borderColor:"gray"
  },

  floatBtn:{
    position:"absolute",
    top:10,
    left:10,
    borderWidth:3,
    borderRadius:"50%",
    borderColor:"white",
    backgroundColor:"rgba(145, 131, 131, 0.3)",
    padding:3,
  },

  recipeName:{
    fontSize:30,
    color:"#4B3B2A",
    fontWeight:600,
    textAlign:"center",
    padding:10,
    borderBottomWidth:3,
    borderColor:"white",
    backgroundColor:"rgba(237, 234, 237, 0.7)"

  },
  description:{
    fontSize:18,
    textAlign:"center",
    marginVertical:10
  },
  

  detailBoxContainer:{
    flexDirection:"row",
    gap:10,
    marginHorizontal:"20%",
    marginTop:15
  },

  detailBox:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"center",
    gap:5,
    backgroundColor:"white",
    flex:1,
    padding:10,
    borderRadius:10
  },

  detailText:{
    fontSize:20,
    color:"black",
  },

  ingredientTitle:{
    textAlign:"center",
    fontSize:20,
    color: "rgba(79, 79, 79, 1)",
    marginVertical:15,
    bordorBottomWidth:3,
    borderColor:"black",
    paddingBottom:15
  },

  ingredientText:{
    color:"black",
    marginVertical:5,
    fontSize:16,
    textTransform:"capitalize"
  }
  
})