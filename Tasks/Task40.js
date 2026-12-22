import React, {useState} from 'react';
import {View, TextInput, Button, StyleSheet} from 'react-native';
import {createStore} from 'redux';
import {Provider, connect} from 'react-redux';

function reducer(state = {text: ''}, action) {
  if (action.type === 'SET_TEXT') {
    return {text: action.payload};
  }

  return state;
}

const store = createStore(reducer);

class MyClassPage extends React.Component {
  state = {
    text: this.props.savedText,
  };

  handleChange = value => {
    this.setState({text: value});
    this.props.dispatch({
      type: 'SET_TEXT',
      payload: value,
    });
  };

  render() {
    return (
      <TextInput
        style={styles.input}
        placeholder="Enter text"
        value={this.state.text}
        onChangeText={this.handleChange}
      />
    );
  }
}

function mapStateToProps(state) {
  return {savedText: state.text};
}

const ConnectedPage = connect(mapStateToProps)(MyClassPage);

export default function Task40() {
  const [show, setShow] = useState(true);

  return (
    <Provider store={store}>
      <View style={styles.container}>
        {show && <ConnectedPage />}

        <Button
          title={show ? 'Hide' : 'Show'}
          onPress={() => setShow(!show)}
        />
      </View>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: 'white',
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    marginBottom: 20,
    color: 'black',
  },
});