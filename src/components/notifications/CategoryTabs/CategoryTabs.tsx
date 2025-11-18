import React, {memo, useRef} from 'react';
import {ScrollView, TouchableOpacity, Text, View} from 'react-native';
import {NotificationCategory} from '../../../types/notifications';
import {categoryTabsStyles} from './styles';

interface CategoryTabsProps {
  categories: NotificationCategory[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

const CategoryTabs = memo<CategoryTabsProps>(
  ({categories, selectedCategory, onSelectCategory}) => {
    const scrollViewRef = useRef<ScrollView>(null);

    const handleCategoryPress = (categoryId: string, index: number) => {
      onSelectCategory(categoryId);
      scrollViewRef.current?.scrollTo({
        x: index * 100,
        animated: true,
      });
    };

    return (
      <View style={categoryTabsStyles.container}>
        <ScrollView
          ref={scrollViewRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={categoryTabsStyles.contentContainer}>
          {categories.map((category, index) => {
            const isSelected = selectedCategory === category.id;
            return (
              <TouchableOpacity
                key={category.id}
                style={categoryTabsStyles.tab}
                onPress={() => handleCategoryPress(category.id, index)}
                activeOpacity={0.7}>
                <Text
                  style={[
                    categoryTabsStyles.tabText,
                    isSelected && categoryTabsStyles.tabTextSelected,
                  ]}>
                  {category.name}
                </Text>
                {isSelected && <View style={categoryTabsStyles.underline} />}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  },
);

CategoryTabs.displayName = 'CategoryTabs';

export default CategoryTabs;
