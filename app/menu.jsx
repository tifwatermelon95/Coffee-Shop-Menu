import {StyleSheet, Appearance, Platform, ScrollView, View, Text, Image, FlatList} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import {MENU_ITEMS} from '@/constants/MenuItems';
import MENU_IMAGES from '@/constants/MenuImages';

export default function MenuScreen() {
    const colorScheme = Appearance.getColorScheme();
    const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;
    console.log('DEBUG Colors:', Colors, 'colorScheme:', colorScheme, 'theme:', theme);
    const styles = createStyles(theme, colorScheme);
    const Container = Platform.OS === 'web' ? ScrollView : SafeAreaView;
    const separatorComp =<View style={styles.separator}/>;

    //const headerComp = <Text>Top of List</Text>
    const footerComp = <Text style={{color: theme.text}}>End of Menu</Text>

    return (
        <Container style={styles.container}>
            <FlatList
                data={MENU_ITEMS}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}
                ItemSeparatorComponent={separatorComp}
                //ListHeaderComponent={headerComp}
                ListFooterComponent={footerComp}
                ListFooterComponentStyle={styles.footerComp}
                ListEmptyComponent={<Text>No items</Text>}
                renderItem={({item}) => (
                    <View style={styles.row}>
                        <View style={styles.menuTextRow}>
                            <Text style={[styles.menuItemTitle, styles.menuItemText]}>{item.title}</Text>
                            <Text style={styles.menuItemText}>{item.description}</Text>
                            <Text>${item.price}</Text>
                        </View>
                        <Image
                            source={MENU_IMAGES[item.id - 1]}
                            style={styles.menuImage}
                        />
                    </View>
                )}
            />
        </Container>
    )

}

function createStyles(theme, colorScheme) {
    return StyleSheet.create({
        contentContainer: {
            paddingTop: 10,
            paddingBottom: 100,
            paddingHorizontal: 12,
            backgroundColor: theme.background,
            flexGrow: 1
        },
        separator: {
            height: 1,
            backgroundColor: colorScheme === 'dark' ? '#b17070ff' : '#e2d81eff',
            width: '50%',
            maxWidth: 300,
            marginHorizontal: 'auto',
            marginBottom: 16     
        },
        footerComp: {
            marginHorizontal: 'auto',
        },
        row:{
            flexDirection: 'row',
            width: '100%',
            alignItems: 'stretch',
            maxWidth: 600,
            height: 100,
            marginBottom: 12,
            borderStyle: 'solid',
            borderColor: colorScheme === 'dark' ? '#df2de2ff' : '#000',
            borderWidth: 1.5,
            borderRadius: 20,
            overflow: 'hidden',
            marginHorizontal: 'auto',
        },
        menuTextRow:{
            width: '65%',
            paddingTop: 10,
            paddingLeft: 15,
            paddingRight: 5,
            flex: 1
        },
        menuItemTitle:{
            fontSize: 18,
            textDecorationLine: 'underline'
        },
        menuItemText:{
            color: theme.text
        },
        menuImage: {
            width: 120,
            height: 100
        }

    })
}