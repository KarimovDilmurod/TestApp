import React, {memo} from 'react';
import {ScrollView, TouchableOpacity, ImageBackground} from 'react-native';
import {CardData} from '../../../types/home';
import {CARDS} from '../../../constants/home';
import {cardsStyles} from './styles';
import {AddIcon} from '../../../assets/icons';

interface CardProps {
  card: CardData;
  index: number;
}

const Card = memo<CardProps>(({card, index}) => {
  const backgroundImage =
    index === 0
      ? require('../../../assets/images/c1.png')
      : require('../../../assets/images/c2.png');

  return (
    <ImageBackground
      source={backgroundImage}
      style={[cardsStyles.card, {backgroundColor: card.backgroundColor}]}
      imageStyle={cardsStyles.cardImage}
    />
  );
});

Card.displayName = 'Card';

const AddCard = memo(() => (
  <TouchableOpacity
    style={[cardsStyles.addCardContent, cardsStyles.addCard]}
    activeOpacity={0.7}>
    <AddIcon />
  </TouchableOpacity>
));

AddCard.displayName = 'AddCard';

const Cards = memo(() => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    style={cardsStyles.cardsContainer}
    contentContainerStyle={cardsStyles.cardsContentContainer}>
    {CARDS.map((card, index) => (
      <Card key={index} card={card} index={index} />
    ))}
    <AddCard />
  </ScrollView>
));

Cards.displayName = 'Cards';

export default Cards;

