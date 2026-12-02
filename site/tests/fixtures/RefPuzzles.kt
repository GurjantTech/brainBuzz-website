// Reference dump of the app's daily puzzles (Crowns, Sun & Moon, Number Trail, Sudoku 6×6, Clue Link,
// Word Ladder), compared against the JS port in engine/puzzles.js. See README "How the games match the app".
import com.app.dailybrainchallenge.domain.game.*
import com.app.dailybrainchallenge.domain.model.*
import kotlin.random.Random

fun q(s: String) = "\"" + s.replace("\\", "\\\\").replace("\"", "\\\"") + "\""
fun links(m: Map<Int, SunMoonLink>) = m.entries.sortedBy { it.key }.joinToString(",", "{", "}") { "\"${it.key}\":${q(it.value.name)}" }

fun dump(type: GameType, random: Random, d: Difficulty): String = when (type) {
    GameType.CROWNS -> Crowns.generate(d, random).let { "{\"regions\":${it.regions},\"solution\":${it.solution}}" }
    GameType.SUN_MOON -> SunMoon.generate(d, random).let {
        "{\"solution\":${it.solution},\"givens\":${it.givens},\"right\":${links(it.right)},\"down\":${links(it.down)}}"
    }
    GameType.NUMBER_TRAIL -> NumberTrail.generate(d, random).let { p ->
        "{\"numbers\":${p.numbers.entries.sortedBy { it.key }.joinToString(",", "{", "}") { "\"${it.key}\":${it.value}" }},\"solution\":${p.solution}}"
    }
    GameType.SUDOKU_SIX -> SudokuSix.generate(d, random).let { "{\"puzzle\":${it.puzzle},\"solution\":${it.solution}}" }
    else -> error("not a grid puzzle")
}

fun main() {
    val out = StringBuilder()
    fun line(key: String, v: String) { out.append("{\"k\":${q(key)},\"v\":$v}\n") }
    val grids = listOf(GameType.CROWNS, GameType.SUN_MOON, GameType.NUMBER_TRAIL, GameType.SUDOKU_SIX)
    // Random.nextDouble, which Crowns uses and the rest of the site doesn't.
    for (seed in listOf(0L, 7L, 20_000L)) {
        val r = Random(seed)
        line("double:$seed", List(6) { r.nextDouble() }.toString())
        line("doubleRange:$seed", List(6) { r.nextDouble(0.15, 1.0) }.toString())
    }
    for (day in listOf(20_400L, 20_401L, 20_402L, 20_419L, 20_423L, 20_424L, 20_425L, 20_500L, 21_000L)) {
        for (type in grids) line("daily:${type.name}:$day", dump(type, DailyPuzzles.dailyRandom(type, day), Difficulty.MEDIUM))
        val clue = ClueLink.daily(day)
        line("daily:CLUE_LINK:$day", "{\"answer\":${q(clue.answer)},\"options\":${clue.options(DailyPuzzles.dailyRandom(GameType.CLUE_LINK, day)).joinToString(",", "[", "]") { q(it) }}}")
        line("daily:WORD_LADDER:$day", WordLadder.daily(day).rungs.joinToString(",", "[", "]") { q(it.word) })
    }
    for (type in grids) for (d in Difficulty.entries) for (seed in 1L..3L) line("seed:${type.name}:${d.name}:$seed", dump(type, Random(seed), d))
    line("ordinals", grids.plus(listOf(GameType.CLUE_LINK, GameType.WORD_LADDER)).joinToString(",", "{", "}") { "\"${it.name}\":${it.ordinal}" })
    line("clueAnswers", ClueLink.PUZZLES.joinToString(",", "[", "]") { q(it.answer) })
    line("ladders", WordLadder.PUZZLES.joinToString(",", "[", "]") { l -> l.rungs.joinToString("-", "\"", "\"") { it.word } })
    print(out)
}
