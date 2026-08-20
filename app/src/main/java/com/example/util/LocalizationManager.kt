package com.example.util

object LocalizationManager {

    fun formatPrice(amount: Double, currency: String): String {
        return when (currency) {
            "USD" -> "$$amount"
            "EUR" -> "$amount €"
            "GBP" -> "£$amount"
            "CDF" -> "${amount.toLong()} CDF"
            "ZAR" -> "R $amount"
            "NGN" -> "₦${amount.toLong()}"
            "XOF" -> "${amount.toLong()} FCFA"
            "XAF" -> "${amount.toLong()} FCFA"
            else -> "$amount $currency"
        }
    }

    fun getTranslation(key: String, lang: String): String {
        val translations = mapOf(
            "app_name" to mapOf("fr" to "DIESEL ✖", "en" to "DIESEL ✖", "es" to "DIESEL ✖", "pt" to "DIESEL ✖", "ar" to "DIESEL ✖"),
            "nav_home" to mapOf("fr" to "Accueil", "en" to "Home", "es" to "Inicio", "pt" to "Início", "ar" to "الرئيسية"),
            "nav_matches" to mapOf("fr" to "Matchs", "en" to "Matches", "es" to "Partidos", "pt" to "Jogos", "ar" to "المباريات"),
            "nav_live" to mapOf("fr" to "Live", "en" to "Live", "es" to "En Vivo", "pt" to "Ao Vivo", "ar" to "مباشر"),
            "nav_history" to mapOf("fr" to "Historique", "en" to "History", "es" to "Historial", "pt" to "Histórico", "ar" to "السجل"),
            "nav_premium" to mapOf("fr" to "Premium", "en" to "Premium", "es" to "Premium", "pt" to "Premium", "ar" to "بريميوم"),
            "nav_profile" to mapOf("fr" to "Profil", "en" to "Profile", "es" to "Perfil", "pt" to "Perfil", "ar" to "الملف"),
            "live_matches" to mapOf("fr" to "Matchs en Direct", "en" to "Live Matches", "es" to "Partidos en Directo", "pt" to "Jogos Ao Vivo", "ar" to "المباريات المباشرة"),
            "today_matches" to mapOf("fr" to "Matchs du Jour", "en" to "Today's Matches", "es" to "Partidos de Hoy", "pt" to "Jogos de Hoje", "ar" to "مباريات اليوم"),
            "top_analyses" to mapOf("fr" to "Top Analyses", "en" to "Top Analyses", "es" to "Mejores Análisis", "pt" to "Principais Análises", "ar" to "أفضل التحليلات"),
            "stat_confidence" to mapOf("fr" to "Confiance Statistique", "en" to "Statistical Confidence", "es" to "Confianza Estadística", "pt" to "Confiança Estatística", "ar" to "الثقة الإحصائية"),
            "tab_synthesis" to mapOf("fr" to "Synthèse", "en" to "Overview", "es" to "Resumen", "pt" to "Síntese", "ar" to "الملخص"),
            "tab_30matches" to mapOf("fr" to "30 Matchs", "en" to "30 Matches", "es" to "30 Partidos", "pt" to "30 Jogos", "ar" to "30 مباراة"),
            "tab_h2h" to mapOf("fr" to "H2H", "en" to "H2H", "es" to "H2H", "pt" to "H2H", "ar" to "المواجهات"),
            "tab_ht" to mapOf("fr" to "1ère MT", "en" to "1st Half", "es" to "1ª Parte", "pt" to "1º Tempo", "ar" to "الشوط الأول"),
            "tab_scores" to mapOf("fr" to "Scores", "en" to "Scores", "es" to "Marcadores", "pt" to "Placares", "ar" to "النتائج"),
            "tab_players" to mapOf("fr" to "Joueurs & Absences", "en" to "Players & Absences", "es" to "Jugadores y Bajas", "pt" to "Jogadores e Ausências", "ar" to "اللاعبون والغيابات"),
            "tab_odds" to mapOf("fr" to "Cotes & Value", "en" to "Odds & Value", "es" to "Cuotas y Valor", "pt" to "Odds e Valor", "ar" to "الاحتمالات والقيمة"),
            "tab_standings" to mapOf("fr" to "Classement", "en" to "Standings", "es" to "Clasificación", "pt" to "Classificação", "ar" to "الترتيب"),
            "disclaimer_text" to mapOf(
                "fr" to "Les analyses sont basées sur des données statistiques et ne garantissent jamais le résultat d'un événement sportif. Jouez avec modération.",
                "en" to "Analyses are based on statistical data and never guarantee the outcome of a sports event. Play responsibly.",
                "es" to "Los análisis se basan en datos estadísticos y nunca garantizan el resultado de un evento deportivo. Juegue con moderación.",
                "pt" to "As análises são baseadas em dados estatísticos e nunca garantem o resultado de um evento esportivo. Jogue com moderação.",
                "ar" to "تعتمد التحليلات على بيانات إحصائية ولا تضمن أبدًا نتيجة حدث رياضي. العب بمسؤولية."
            )
        )
        return translations[key]?.get(lang) ?: translations[key]?.get("fr") ?: key
    }
}
