import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';


export default function FormScreen({ navigation }) {
  const [formData, setFormData] = useState({
    student_id: '',
    full_name: '',
    course: '',
    year_level: '',
  });


  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Student Registration</Text>


        <TextInput style={styles.input} placeholder="Student ID" onChangeText={val => setFormData({ ...formData, student_id: val })} />
        <TextInput style={styles.input} placeholder="Full Name" onChangeText={val => setFormData({ ...formData, full_name: val })} />
        <TextInput style={styles.input} placeholder="Course" onChangeText={val => setFormData({ ...formData, course: val })} />
        <TextInput style={styles.input} placeholder="Year Level" keyboardType="numeric" onChangeText={val => setFormData({ ...formData, year_level: val })} />

        <View style={styles.button}>
          <Button color="#6f5e4f" title="Submit" onPress={() => navigation.navigate('Confirmation', { formData })} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}


const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f7efda',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    color: '#6f5e4f',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  input: {
    width: '60%',
    backgroundColor: '#e3bbbd',
    height: 40,
    borderColor: '#df949d',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
    color: '#6f5e4f',
  },
  button: {
    marginTop: 10,
    width: '30%',
    backgroundColor: '#df949d',
    borderRadius: 5,
    overflow: 'hidden',
  },
});
