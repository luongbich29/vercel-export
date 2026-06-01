import React from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  Image,
} from 'react-native';
import { colors, spacing, radius } from '@/constants/colors';
import { Button } from '@/components/Button';

export default function StoryScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Câu chuyện của chúng tôi</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <Image
          source={{ uri: 'https://images.pexels.com/photos/2873751/pexels-photo-2873751.jpeg' }}
          style={styles.heroImage}
        />

        {/* Brand Story */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Macca Anh Quốc</Text>
          <Text style={styles.storyText}>
            Macca Anh Quốc là một thương hiệu thực phẩm sức khỏe Việt Nam, chuyên cung cấp hạt
            macca cao cấp, hạt dinh dưỡng và sản phẩm nông sản chất lượng, thu hoạch trực tiếp từ
            các trang trại tại Đắk Lắk.
          </Text>
          <Text style={styles.storyText}>
            Chúng tôi tin rằng sức khỏe bắt đầu từ những lựa chọn nhỏ hàng ngày. Mỗi hạt macca,
            mỗi hạt dinh dưỡng là một bước chân hướng tới cuộc sống khỏe mạnh, tươi sáng.
          </Text>
        </View>

        {/* Mission */}
        <View style={styles.missionSection}>
          <View style={styles.missionItem}>
            <Text style={styles.missionIcon}>🎯</Text>
            <Text style={styles.missionTitle}>Sứ mệnh</Text>
            <Text style={styles.missionDesc}>
              Cung cấp những sản phẩm nông sản sạch, chất lượng cao, mang lại sức khỏe và hạnh
              phúc cho gia đình Việt
            </Text>
          </View>

          <View style={styles.missionItem}>
            <Text style={styles.missionIcon}>💚</Text>
            <Text style={styles.missionTitle}>Giá trị cốt lõi</Text>
            <Text style={styles.missionDesc}>
              Chân thành, chăm sóc, đáng tin cậy. Ưu tiên chất lượng, sự bền vững và phục vụ
              tấm tình
            </Text>
          </View>

          <View style={styles.missionItem}>
            <Text style={styles.missionIcon}>🌱</Text>
            <Text style={styles.missionTitle}>Cam kết bền vững</Text>
            <Text style={styles.missionDesc}>
              Hỗ trợ nông dân địa phương, nông nghiệp bền vững, giảm thiểu tác động đến môi trường
            </Text>
          </View>
        </View>

        {/* Origin Story */}
        <View style={styles.originSection}>
          <Image
            source={{ uri: 'https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg' }}
            style={styles.originImage}
          />
          <Text style={styles.originTitle}>Từ Đắk Lắk đến bàn ăn bạn</Text>
          <Text style={styles.originText}>
            Các trang trại ở Đắk Lắk được chọn lọc kỹ lưỡng. Chúng tôi làm việc trực tiếp với
            nông dân, hiểu rõ từng khúc đất, từng cây hạt.
          </Text>
          <Text style={styles.originText}>
            Thu hoạch vào đúng thời điểm chín muồi, xử lý chuyên nghiệp không dùng chất bảo quản.
            Từ nông trại đến tay bạn chỉ trong vài ngày, giữ trọn hương vị và dinh dưỡng.
          </Text>
        </View>

        {/* Quality Promise */}
        <View style={styles.qualitySection}>
          <Text style={styles.qualityTitle}>Cam kết chất lượng</Text>

          <View style={styles.qualityItem}>
            <Text style={styles.qualityIcon}>✓</Text>
            <View style={styles.qualityContent}>
              <Text style={styles.qualityItemTitle}>100% tự nhiên</Text>
              <Text style={styles.qualityItemDesc}>
                Không chất bảo quản, không phụ gia, không màu nhân tạo
              </Text>
            </View>
          </View>

          <View style={styles.qualityItem}>
            <Text style={styles.qualityIcon}>✓</Text>
            <View style={styles.qualityContent}>
              <Text style={styles.qualityItemTitle}>Kiểm soát chất lượng khắt khe</Text>
              <Text style={styles.qualityItemDesc}>
                Từng sản phẩm được kiểm tra trước khi gửi tới bạn
              </Text>
            </View>
          </View>

          <View style={styles.qualityItem}>
            <Text style={styles.qualityIcon}>✓</Text>
            <View style={styles.qualityContent}>
              <Text style={styles.qualityItemTitle}>Đóng gói chuyên nghiệp</Text>
              <Text style={styles.qualityItemDesc}>
                Giữ nguyên độ tươi, hương vị và dinh dưỡng tự nhiên
              </Text>
            </View>
          </View>

          <View style={styles.qualityItem}>
            <Text style={styles.qualityIcon}>✓</Text>
            <View style={styles.qualityContent}>
              <Text style={styles.qualityItemTitle}>Hỗ trợ tận tâm</Text>
              <Text style={styles.qualityItemDesc}>
                Dịch vụ khách hàng 24/7, bảo hành đổi trả, giao hàng nhanh
              </Text>
            </View>
          </View>
        </View>

        {/* Values */}
        <View style={styles.valuesSection}>
          <Text style={styles.valuesTitle}>Những giá trị chúng tôi theo đuổi</Text>
          <Text style={styles.valuesText}>
            Chúng tôi tin rằng một sản phẩm tốt không chỉ là hàng hóa, mà là thể hiện của sự chăm
            sóc, tình yêu và trách nhiệm với người thân.
          </Text>
          <Text style={styles.valuesText}>
            Mỗi lần bạn chọn Macca Anh Quốc, bạn không chỉ mua hạt dinh dưỡng, mà còn ủng hộ nông
            nghiệp sạch, bền vững và công bằng với nông dân Việt.
          </Text>
        </View>

        {/* Contact Section */}
        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>Kết nối với chúng tôi</Text>
          <Text style={styles.contactText}>
            Có câu hỏi? Muốn biết thêm về sản phẩm của chúng tôi? Hãy liên lạc với đội chăm sóc
            khách hàng của chúng tôi.
          </Text>
          <Button
            text="Liên hệ ngay"
            onPress={() => {}}
            variant="primary"
            style={styles.contactButton}
          />
        </View>

        <View style={{ height: spacing.lg }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.macadamia,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  headerTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 20,
    color: colors.text.main,
  },
  heroImage: {
    width: '100%',
    height: 200,
  },
  section: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
  },
  sectionTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 20,
    color: colors.text.main,
    marginBottom: spacing.md,
  },
  storyText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.muted,
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  missionSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  missionItem: {
    backgroundColor: colors.background.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.soft,
    alignItems: 'center',
    textAlign: 'center',
  },
  missionIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  missionTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    color: colors.text.main,
    marginBottom: spacing.sm,
  },
  missionDesc: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 13,
    color: colors.text.muted,
    lineHeight: 19,
    textAlign: 'center',
  },
  originSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  originImage: {
    width: '100%',
    height: 200,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
  },
  originTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    color: colors.text.main,
    marginBottom: spacing.md,
  },
  originText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.muted,
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  qualitySection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
    backgroundColor: colors.background.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
  },
  qualityTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    color: colors.text.main,
    marginBottom: spacing.lg,
  },
  qualityItem: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  qualityIcon: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 20,
    color: colors.status.success,
    marginRight: spacing.md,
    marginTop: 2,
  },
  qualityContent: {
    flex: 1,
  },
  qualityItemTitle: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 14,
    color: colors.text.main,
  },
  qualityItemDesc: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 12,
    color: colors.text.muted,
    marginTop: 2,
  },
  valuesSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
    backgroundColor: colors.green.leafLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  valuesTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    color: colors.text.main,
    marginBottom: spacing.md,
  },
  valuesText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.muted,
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  contactSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
    backgroundColor: colors.primary.goldLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  contactTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    color: colors.brown.earth,
    marginBottom: spacing.sm,
  },
  contactText: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 14,
    color: colors.text.muted,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  contactButton: {
    alignSelf: 'flex-start',
  },
});
