import React, { Component } from 'react';
import { StyleSheet, View } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
export class Footer extends Component {
  render() {
    return (
      <View style={styles.footerContainer}>
        <AntDesign name="home" color="#350404" size={24} />
         <FontAwesome name="history" color="#000000" size={24} />
      </View>
    )
  }
}
const styles = StyleSheet.create({
  footerContainer: {
    display: "flex",
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    height: 50,
  }
});

export default Footer
