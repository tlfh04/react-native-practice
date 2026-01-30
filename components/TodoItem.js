import { Pressable, StyleSheet, Text, View } from "react-native";
import CheckboxUnchecked from "../assets/checkbox-unchecked.svg";
import CheckboxChecked from "../assets/checkbox-checked.svg";
import Delete from "../assets/delete.svg";
import React from "react";

const TodoItem = () => {
  return (
    <View style={styles.itemContainer}>
      <Pressable style={styles.itemTextChecked} hitSlop={10}>
        <CheckboxUnchecked />
        <CheckboxChecked style={styles.itemCheckboxCheckedIcon} />
      </Pressable>
      <Text style={[styles.itemText, styles.itemTextChecked]}>코딩하기</Text>
      <Pressable
        style={[styles.deleteButton, styles.deleteButtonDone]}
        hitSlop={10}
      ></Pressable>
    </View>
  );
};

export default TodoItem;

const styles = StyleSheet.create({});
